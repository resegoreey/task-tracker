from pathlib import Path
from fastapi import FastAPI, Depends, HTTPException
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from .database import Base, engine, get_db
from . import models, schemas

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Task Tracker API", version="1.0.0")


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.get("/api/tasks", response_model=list[schemas.TaskResponse])
def get_tasks(db: Session = Depends(get_db)):
    return db.query(models.Task).order_by(models.Task.id.desc()).all()


@app.post("/api/tasks", response_model=schemas.TaskResponse, status_code=201)
def create_task(task: schemas.TaskCreate, db: Session = Depends(get_db)):
    if task.status not in ["todo", "doing", "done"]:
        raise HTTPException(status_code=400, detail="Invalid task status")
    new_task = models.Task(**task.model_dump())
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task


@app.put("/api/tasks/{task_id}", response_model=schemas.TaskResponse)
def update_task(task_id: int, task: schemas.TaskUpdate, db: Session = Depends(get_db)):
    if task.status not in ["todo", "doing", "done"]:
        raise HTTPException(status_code=400, detail="Invalid task status")
    existing = db.query(models.Task).filter(models.Task.id == task_id).first()
    if existing is None:
        raise HTTPException(status_code=404, detail="Task not found")
    existing.title = task.title
    existing.description = task.description
    existing.status = task.status
    db.commit()
    db.refresh(existing)
    return existing


@app.delete("/api/tasks/{task_id}", status_code=204)
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    db.delete(task)
    db.commit()


app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
