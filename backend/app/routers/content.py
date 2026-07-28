from fastapi import APIRouter

from app.db import db

router = APIRouter(tags=["content"])


@router.get("/colorways")
async def get_colorways():
    cursor = db.colorways.find({}, {"_id": 0}).sort("order", 1)
    return [doc async for doc in cursor]


@router.get("/specs")
async def get_specs():
    cursor = db.specs.find({}, {"_id": 0}).sort("order", 1)
    return [doc async for doc in cursor]


@router.get("/pillars")
async def get_pillars():
    cursor = db.pillars.find({}, {"_id": 0}).sort("order", 1)
    return [doc async for doc in cursor]
