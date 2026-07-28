from pydantic import BaseModel, EmailStr, Field


class WaitlistIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    colorway_id: str = Field(min_length=1, max_length=60)
