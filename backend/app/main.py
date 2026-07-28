import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import content, waitlist

app = FastAPI(title="HIMAL API", version="0.1.0")

origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:4200").split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(content.router, prefix="/api")
app.include_router(waitlist.router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok"}
