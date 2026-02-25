"""
WebSocket Connection Manager for real-time features
"""

from typing import Dict, List
from fastapi import WebSocket
import json
import logging

logger = logging.getLogger(__name__)


class WebSocketManager:
    """Manage WebSocket connections for real-time chat and notifications."""
    
    def __init__(self):
        # Map of room_id to list of WebSocket connections
        self.active_connections: Dict[str, List[WebSocket]] = {}
    
    async def connect(self, websocket: WebSocket, room_id: str):
        """Accept and store a new WebSocket connection."""
        await websocket.accept()
        
        if room_id not in self.active_connections:
            self.active_connections[room_id] = []
        
        self.active_connections[room_id].append(websocket)
        logger.info(f"Client connected to room {room_id}. Total: {len(self.active_connections[room_id])}")
        
        # Send welcome message
        await websocket.send_json({
            "type": "system",
            "message": f"Connected to room: {room_id}"
        })
    
    def disconnect(self, websocket: WebSocket, room_id: str):
        """Remove a WebSocket connection."""
        if room_id in self.active_connections:
            if websocket in self.active_connections[room_id]:
                self.active_connections[room_id].remove(websocket)
                logger.info(f"Client disconnected from room {room_id}")
            
            # Clean up empty rooms
            if not self.active_connections[room_id]:
                del self.active_connections[room_id]
    
    async def broadcast(self, room_id: str, message: dict):
        """Broadcast a message to all connections in a room."""
        if room_id not in self.active_connections:
            return
        
        # Add timestamp to message
        from datetime import datetime
        message["timestamp"] = datetime.now().isoformat()
        
        # Send to all connected clients
        disconnected = []
        for connection in self.active_connections[room_id]:
            try:
                await connection.send_json(message)
            except Exception as e:
                logger.error(f"Error sending message: {e}")
                disconnected.append(connection)
        
        # Clean up disconnected clients
        for conn in disconnected:
            self.disconnect(conn, room_id)
    
    async def send_personal_message(self, websocket: WebSocket, message: dict):
        """Send a message to a specific client."""
        try:
            await websocket.send_json(message)
        except Exception as e:
            logger.error(f"Error sending personal message: {e}")
    
    def get_room_stats(self, room_id: str) -> dict:
        """Get statistics for a room."""
        connections = self.active_connections.get(room_id, [])
        return {
            "room_id": room_id,
            "connected_clients": len(connections)
        }


# Global WebSocket manager instance
websocket_manager = WebSocketManager()


async def connect(websocket: WebSocket, room_id: str):
    """Connect a WebSocket to a room."""
    await websocket_manager.connect(websocket, room_id)


async def disconnect(websocket: WebSocket, room_id: str):
    """Disconnect a WebSocket from a room."""
    websocket_manager.disconnect(websocket, room_id)


async def broadcast(room_id: str, message: dict):
    """Broadcast a message to a room."""
    await websocket_manager.broadcast(room_id, message)
