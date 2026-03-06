from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import SessionLocal
from .. import models, schemas
from ..dependencies import get_current_user

router = APIRouter(prefix="/api/v1/tasks", tags=["Tasks"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def create_task(
    task: schemas.TaskCreate,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    new_task = models.Task(
        title=task.title,
        description=task.description,
        owner_id=user["user_id"]
    )

    db.add(new_task)
    db.commit()

    return {"message": "Task created"}


@router.get("/")
def get_tasks(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    tasks = db.query(models.Task).filter(
        models.Task.owner_id == user["user_id"]
    ).all()

    return tasks


@router.delete("/{task_id}")
def delete_task(
    task_id: int,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    if user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin only")

    task = db.query(models.Task).filter(
        models.Task.id == task_id
    ).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()

    return {"message": "Task deleted"}