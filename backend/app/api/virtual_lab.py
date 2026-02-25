"""
Virtual Lab API Routes
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Dict, Any, List
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


class SimulationRequest(BaseModel):
    simulation_id: str
    parameters: Dict[str, Any]


class SimulationResponse(BaseModel):
    success: bool
    data: Dict[str, Any]
    chart_data: List[Dict[str, Any]]
    explanation: str
    error: str = None


@router.get("/simulations")
async def get_available_simulations():
    """Get list of all available simulations."""
    from app.services.virtual_labs import get_all_simulations
    
    return {"simulations": get_all_simulations()}


@router.get("/simulations/{sim_id}/parameters")
async def get_simulation_parameters(sim_id: str):
    """Get parameters for a specific simulation."""
    from app.services.virtual_labs import get_simulation
    
    simulation = get_simulation(sim_id)
    if not simulation:
        raise HTTPException(status_code=404, detail="Simulation not found")
    
    return {"parameters": simulation.get_parameters()}


@router.post("/simulations/{sim_id}/run", response_model=SimulationResponse)
async def run_simulation(sim_id: str, request: SimulationRequest):
    """Run a simulation with given parameters."""
    from app.services.virtual_labs import get_simulation
    
    simulation = get_simulation(sim_id)
    if not simulation:
        raise HTTPException(status_code=404, detail="Simulation not found")
    
    try:
        result = simulation.run(request.parameters)
        
        return SimulationResponse(
            success=result.success,
            data=result.data,
            chart_data=result.chart_data,
            explanation=result.explanation,
            error=result.error
        )
        
    except Exception as e:
        logger.error(f"Simulation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/simulations/{sim_id}/instructions")
async def get_simulation_instructions(sim_id: str):
    """Get step-by-step instructions for a simulation."""
    instructions = {
        "titration": {
            "title": "Acid-Base Titration",
            "steps": [
                "Set the acid concentration (typically 0.1 M)",
                "Set the base concentration (typically 0.1 M)",
                "Set the initial acid volume (typically 25 mL)",
                "Adjust the pKa value based on the acid type",
                "Click 'Run Simulation' to see the titration curve",
                "Observe the equivalence point where pH changes rapidly",
                "Export results if needed for your report"
            ],
            "learning_objectives": [
                "Understand the concept of equivalence point",
                "Observe how pH changes during titration",
                "Learn to interpret titration curves"
            ]
        },
        "projectile": {
            "title": "Projectile Motion",
            "steps": [
                "Set the initial velocity (5-50 m/s)",
                "Set the launch angle (0-90 degrees)",
                "Set the initial height if launching from elevated position",
                "Click 'Run Simulation' to see the trajectory",
                "Observe the range, max height, and flight time",
                "Try different angles to find optimal range (hint: 45°)"
            ],
            "learning_objectives": [
                "Understand projectile motion physics",
                "Learn how angle affects trajectory",
                "Calculate range and maximum height"
            ]
        },
        "logic_gate": {
            "title": "Logic Gate Simulator",
            "steps": [
                "Select the gate type (AND, OR, NOT, etc.)",
                "Set Input A (0 or 1)",
                "Set Input B (0 or 1, not used for NOT gate)",
                "Click 'Run Simulation' to see the output",
                "Study the complete truth table",
                "Try all input combinations to verify gate behavior"
            ],
            "learning_objectives": [
                "Understand boolean logic operations",
                "Learn truth tables for basic gates",
                "Build intuition for digital circuits"
            ]
        },
        "neuron": {
            "title": "Neuron Action Potential",
            "steps": [
                "Set the stimulus strength (0-100 mV)",
                "Set the threshold potential (-80 to -40 mV)",
                "Click 'Run Simulation' to see the response",
                "Observe if action potential fires",
                "Study the depolarization and repolarization phases",
                "Try different stimulus strengths to find threshold"
            ],
            "learning_objectives": [
                "Understand neuron electrical activity",
                "Learn about action potential phases",
                "Explore threshold concept"
            ]
        }
    }
    
    return instructions.get(sim_id, {"error": "Instructions not available"})
