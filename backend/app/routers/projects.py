from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import crud, schemas
from ..database import get_db

from ..services import agg_service, ai_service

router = APIRouter(
    prefix="/api/projects",
    tags=["projects"],
)

@router.get("/{project_id}/ai-insights")
def get_project_ai_insights(project_id: int, db: Session = Depends(get_db)):
    # 1. 獲取比價矩陣數據
    analysis_data = agg_service.get_comparison_matrix(db, project_id=project_id)
    if not analysis_data["suppliers"]:
        return {"insights": "尚無報價數據可供 AI 分析。"}
    
    # 2. 呼叫 AI 服務產生建議
    insights = ai_service.generate_quotation_insights(analysis_data)
    return {"insights": insights}

@router.get("/{project_id}/analysis")
def get_project_analysis(project_id: int, db: Session = Depends(get_db)):
    return agg_service.get_comparison_matrix(db, project_id=project_id)

@router.post("/", response_model=schemas.Project)
def create_project(project: schemas.ProjectCreate, db: Session = Depends(get_db)):
    return crud.create_project(db=db, project=project)

@router.get("/", response_model=List[schemas.Project])
def read_projects(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    projects = crud.get_projects(db, skip=skip, limit=limit)
    return projects

@router.get("/{project_id}", response_model=schemas.Project)
def read_project(project_id: int, db: Session = Depends(get_db)):
    db_project = crud.get_project(db, project_id=project_id)
    if db_project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    return db_project
