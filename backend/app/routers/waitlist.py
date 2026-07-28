import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from app.db import db
from app.models import WaitlistIn

router = APIRouter(prefix="/waitlist", tags=["waitlist"])


@router.post("", status_code=201)
async def create_waitlist_entry(entry: WaitlistIn):
    colorway = await db.colorways.find_one({"id": entry.colorway_id})
    if not colorway:
        raise HTTPException(status_code=404, detail="Unknown colourway")

    doc = {
        "id": str(uuid.uuid4()),
        "name": entry.name.strip(),
        "email": entry.email,
        "colorway_id": entry.colorway_id,
        "created_at": datetime.now(timezone.utc),
    }
    await db.waitlist.insert_one(doc)
    return {
        "id": doc["id"],
        "colorway_id": doc["colorway_id"],
        "created_at": doc["created_at"],
    }


@router.get("/counts")
async def get_waitlist_counts():
    pipeline = [{"$group": {"_id": "$colorway_id", "count": {"$sum": 1}}}]
    result: dict[str, int] = {}
    async for doc in db.waitlist.aggregate(pipeline):
        result[doc["_id"]] = doc["count"]
    return result
