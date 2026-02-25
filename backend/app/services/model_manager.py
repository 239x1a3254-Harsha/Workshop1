"""
AI Model Manager with lazy loading, caching, and graceful fallbacks.
"""

import asyncio
import logging
import time
from typing import Optional, Dict, Any, Callable
from functools import lru_cache
from dataclasses import dataclass

from app.core.config import settings

logger = logging.getLogger(__name__)


@dataclass
class ModelStatus:
    """Status information for a loaded model."""
    name: str
    loaded: bool
    load_time: float = 0.0
    last_used: float = 0.0
    error: Optional[str] = None


class ModelManager:
    """
    Centralized AI model manager with:
    - Lazy loading (models load on first use)
    - Caching and memory management
    - Graceful fallbacks
    - Performance monitoring
    """
    
    def __init__(self):
        self._models: Dict[str, Any] = {}
        self._status: Dict[str, ModelStatus] = {}
        self._lock = asyncio.Lock()
        self._load_times: Dict[str, float] = {}
        
        # Model configurations
        self._model_configs = {
            "smollm2": {
                "model_id": settings.SMOLLM2_MODEL,
                "loader": self._load_smollm2,
                "fallback": self._fallback_text_generation,
            },
            "whisper": {
                "model_id": settings.WHISPER_MODEL,
                "loader": self._load_whisper,
                "fallback": self._fallback_speech_to_text,
            },
            "speecht5": {
                "model_id": settings.SPEECHT5_MODEL,
                "loader": self._load_speecht5,
                "fallback": self._fallback_text_to_speech,
            },
        }
    
    async def get_model(self, name: str) -> Any:
        """Get a model, loading it if necessary."""
        if name not in self._models:
            async with self._lock:
                # Double-check after acquiring lock
                if name not in self._models:
                    await self._load_model(name)
        
        # Update last used time
        if name in self._status:
            self._status[name].last_used = time.time()
        
        return self._models.get(name)
    
    async def _load_model(self, name: str) -> bool:
        """Load a model by name."""
        if name not in self._model_configs:
            logger.error(f"Unknown model: {name}")
            return False
        
        config = self._model_configs[name]
        start_time = time.time()
        
        try:
            logger.info(f"Loading model: {name}")
            
            if not settings.ENABLE_AI_MODELS:
                logger.warning(f"AI models disabled, using fallback for {name}")
                self._models[name] = config["fallback"]
                self._status[name] = ModelStatus(
                    name=name,
                    loaded=True,
                    load_time=0.0,
                    error="Using fallback (AI models disabled)"
                )
                return True
            
            # Attempt to load the actual model
            model = await config["loader"]()
            
            if model:
                self._models[name] = model
                load_time = time.time() - start_time
                self._load_times[name] = load_time
                self._status[name] = ModelStatus(
                    name=name,
                    loaded=True,
                    load_time=load_time,
                    last_used=time.time()
                )
                logger.info(f"Model {name} loaded in {load_time:.2f}s")
                return True
            else:
                raise Exception("Model loader returned None")
                
        except Exception as e:
            logger.error(f"Failed to load model {name}: {str(e)}")
            # Use fallback
            self._models[name] = config["fallback"]
            self._status[name] = ModelStatus(
                name=name,
                loaded=True,
                load_time=time.time() - start_time,
                error=f"Using fallback: {str(e)}"
            )
            return True
    
    async def _load_smollm2(self) -> Optional[Any]:
        """Load SmolLM2 model for text generation."""
        try:
            from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline
            
            model = AutoModelForCausalLM.from_pretrained(
                settings.SMOLLM2_MODEL,
                cache_dir=settings.MODEL_CACHE_DIR,
                torch_dtype="auto",
                device_map="auto",
            )
            tokenizer = AutoTokenizer.from_pretrained(
                settings.SMOLLM2_MODEL,
                cache_dir=settings.MODEL_CACHE_DIR
            )
            
            return pipeline(
                "text-generation",
                model=model,
                tokenizer=tokenizer,
                max_new_tokens=500,
                temperature=0.7,
            )
        except Exception as e:
            logger.error(f"Error loading SmolLM2: {e}")
            return None
    
    async def _load_whisper(self) -> Optional[Any]:
        """Load Whisper model for speech-to-text."""
        try:
            import whisper
            return whisper.load_model("tiny")
        except Exception as e:
            logger.error(f"Error loading Whisper: {e}")
            return None
    
    async def _load_speecht5(self) -> Optional[Any]:
        """Load SpeechT5 model for text-to-speech."""
        try:
            from transformers import SpeechT5Processor, SpeechT5ForTextToSpeech, SpeechT5HifiGan
            
            processor = SpeechT5Processor.from_pretrained(settings.SPEECHT5_MODEL)
            model = SpeechT5ForTextToSpeech.from_pretrained(settings.SPEECHT5_MODEL)
            vocoder = SpeechT5HifiGan.from_pretrained("microsoft/speecht5_hifigan")
            
            return {
                "processor": processor,
                "model": model,
                "vocoder": vocoder
            }
        except Exception as e:
            logger.error(f"Error loading SpeechT5: {e}")
            return None
    
    # Fallback functions
    def _fallback_text_generation(self, prompt: str, **kwargs) -> str:
        """Fallback for text generation when AI model fails."""
        logger.warning("Using fallback text generation")
        return f"[AI Model Unavailable] Based on your query: '{prompt[:50]}...', here's a helpful response:\n\nPlease try again later when the AI service is available."
    
    def _fallback_speech_to_text(self, audio_data: bytes) -> str:
        """Fallback for speech-to-text when AI model fails."""
        logger.warning("Using fallback speech-to-text")
        return "[Speech recognition unavailable. Please type your message.]"
    
    def _fallback_text_to_speech(self, text: str) -> bytes:
        """Fallback for text-to-speech when AI model fails."""
        logger.warning("Using fallback text-to-speech")
        return b""  # Empty audio
    
    async def generate_text(self, prompt: str, context: str = "", max_length: int = 500) -> str:
        """Generate text using SmolLM2 with fallback."""
        model = await self.get_model("smollm2")
        
        try:
            # Check if using fallback
            if self._status.get("smollm2", ModelStatus("", False)).error:
                return model(prompt)
            
            # Use actual model
            full_prompt = f"{context}\n\nUser: {prompt}\nAssistant:"
            result = model(full_prompt, max_new_tokens=max_length, return_full_text=False)
            return result[0]["generated_text"].strip()
            
        except Exception as e:
            logger.error(f"Text generation error: {e}")
            return self._fallback_text_generation(prompt)
    
    async def transcribe_audio(self, audio_data: bytes) -> str:
        """Transcribe audio using Whisper with fallback."""
        model = await self.get_model("whisper")
        
        try:
            if self._status.get("whisper", ModelStatus("", False)).error:
                return model(audio_data)
            
            import tempfile
            import os
            
            # Save audio to temporary file
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
                f.write(audio_data)
                temp_path = f.name
            
            try:
                result = model.transcribe(temp_path)
                return result["text"]
            finally:
                os.unlink(temp_path)
                
        except Exception as e:
            logger.error(f"Transcription error: {e}")
            return self._fallback_speech_to_text(audio_data)
    
    async def synthesize_speech(self, text: str) -> bytes:
        """Synthesize speech using SpeechT5 with fallback."""
        model = await self.get_model("speecht5")
        
        try:
            if self._status.get("speecht5", ModelStatus("", False)).error:
                return model(text)
            
            import torch
            import numpy as np
            
            processor = model["processor"]
            tts_model = model["model"]
            vocoder = model["vocoder"]
            
            inputs = processor(text=text, return_tensors="pt")
            
            # Generate speaker embeddings (default)
            speaker_embeddings = torch.zeros((1, 512))
            
            speech = tts_model.generate_speech(
                inputs["input_ids"],
                speaker_embeddings,
                vocoder=vocoder
            )
            
            # Convert to bytes
            audio_array = speech.numpy()
            audio_bytes = (audio_array * 32767).astype(np.int16).tobytes()
            
            return audio_bytes
            
        except Exception as e:
            logger.error(f"Speech synthesis error: {e}")
            return self._fallback_text_to_speech(text)
    
    def get_status(self) -> Dict[str, Any]:
        """Get status of all models."""
        return {
            name: {
                "loaded": status.loaded,
                "load_time": f"{status.load_time:.2f}s",
                "last_used": time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(status.last_used)) if status.last_used else "Never",
                "error": status.error
            }
            for name, status in self._status.items()
        }
    
    async def cleanup(self):
        """Clean up loaded models to free memory."""
        logger.info("Cleaning up AI models...")
        self._models.clear()
        self._status.clear()
        import gc
        gc.collect()
        
        # Clear CUDA cache if available
        try:
            import torch
            if torch.cuda.is_available():
                torch.cuda.empty_cache()
        except ImportError:
            pass
