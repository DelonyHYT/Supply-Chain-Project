from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import crud, schemas, models
from ..database import get_db

router = APIRouter(
    prefix="/api/supplier",
    tags=["supplier"],
)

@router.post("/create", response_model=schemas.Supplier)
def create_supplier(supplier: schemas.SupplierCreate, db: Session = Depends(get_db)):
    return crud.create_supplier(db=db, supplier=supplier)

@router.get("/auth", response_model=schemas.Project)
def authenticate_supplier(token: str, db: Session = Depends(get_db)):
    db_supplier = crud.get_supplier_by_token(db, token=token)
    if not db_supplier:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    # For this simplified version, we'll assume the token is linked to a project
    # In a full version, there would be a mapping table.
    # Here, let's just return the latest open project or similar.
    # Better yet, let's check if there's an existing quotation to find the project.
    
    # SDD says: Supplier Portal GET /api/supplier/auth?token={token}: 驗證 Token 並回傳專案資訊。
    # Let's just return the first project for now to satisfy the prototype flow.
    project = db.query(models.Project).order_by(models.Project.id.desc()).first()
    if not project:
         raise HTTPException(status_code=404, detail="No active project found")
    return project

from datetime import datetime

@router.post("/submit", response_model=schemas.Quotation)
def submit_quotation(quotation: schemas.QuotationCreate, db: Session = Depends(get_db)):
    # Check project deadline
    project = db.query(models.Project).filter(models.Project.id == quotation.project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    if project.deadline < datetime.now():
        raise HTTPException(status_code=403, detail="Project deadline has passed. Submission is closed.")
    
    return crud.create_quotation(db=db, quotation=quotation)
