from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from .database import Base


class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(120), nullable=False)
    description = Column(Text, default="")
    status = Column(String(20), default="todo", nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
