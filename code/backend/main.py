from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
import math

app = FastAPI(title="AutoArch API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Room(BaseModel):
    id: int
    name: str
    x: float
    y: float
    width: float
    height: float
    color: str

class FloorPlanRequest(BaseModel):
    num_rooms: Optional[int] = 4
    total_area: Optional[float] = 1000

@app.get("/")
async def root():
    return {"message": "AutoArch API - AI Floor Plan Generator", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.post("/api/generate", response_model=List[Room])
async def generate_floor_plan(request: FloorPlanRequest):
    room_types = [
        {"name": "Living Room", "min_size": 200, "color": "#6366f1"},
        {"name": "Bedroom", "min_size": 120, "color": "#8b5cf6"},
        {"name": "Kitchen", "min_size": 80, "color": "#ec4899"},
        {"name": "Bathroom", "min_size": 40, "color": "#06b6d4"},
    ]
    
    rooms = []
    canvas_width = 600
    canvas_height = 500
    
    for i in range(request.num_rooms):
        room_type = random.choice(room_types)
        width = room_type["min_size"] + random.uniform(50, 100)
        height = room_type["min_size"] + random.uniform(30, 80)
        
        x = random.uniform(0, canvas_width - width)
        y = random.uniform(0, canvas_height - height)
        
        rooms.append(Room(
            id=i,
            name=room_type["name"],
            x=x,
            y=y,
            width=width,
            height=height,
            color=room_type["color"]
        ))
    
    return rooms

@app.get("/api/room-types")
async def get_room_types():
    return [
        {"name": "Living Room", "min_size": 200, "color": "#6366f1"},
        {"name": "Bedroom", "min_size": 120, "color": "#8b5cf6"},
        {"name": "Kitchen", "min_size": 80, "color": "#ec4899"},
        {"name": "Bathroom", "min_size": 40, "color": "#06b6d4"},
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
