from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str = ""
    status: str = "todo"


class TaskUpdate(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str = ""
    status: str


class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
