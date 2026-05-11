from pydantic import BaseModel, EmailStr
from typing import Optional

class UserCreate(BaseModel):
    # name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserRead(BaseModel):
    id: int
    #name: Optional[str] = None
    email: EmailStr
    is_active: bool
