from sqlalchemy.orm import Session
from . import models, schemas
import uuid

# Projects
def get_project(db: Session, project_id: int):
    return db.query(models.Project).filter(models.Project.id == project_id).first()

def get_projects(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Project).offset(skip).limit(limit).all()

def create_project(db: Session, project: schemas.ProjectCreate):
    db_project = models.Project(**project.model_dump())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

# Suppliers
def create_supplier(db: Session, supplier: schemas.SupplierCreate):
    access_token = str(uuid.uuid4())
    db_supplier = models.Supplier(name=supplier.name, access_token=access_token)
    db.add(db_supplier)
    db.commit()
    db.refresh(db_supplier)
    return db_supplier

def get_supplier_by_token(db: Session, token: str):
    return db.query(models.Supplier).filter(models.Supplier.access_token == token).first()

# Quotations
def create_quotation(db: Session, quotation: schemas.QuotationCreate):
    # Check if quotation already exists for this supplier and project
    db_quotation = db.query(models.Quotation).filter(
        models.Quotation.project_id == quotation.project_id,
        models.Quotation.supplier_id == quotation.supplier_id
    ).first()

    if db_quotation:
        # Delete old items for upsert logic
        db.query(models.QuotationItem).filter(models.QuotationItem.quotation_id == db_quotation.id).delete()
    else:
        db_quotation = models.Quotation(
            project_id=quotation.project_id,
            supplier_id=quotation.supplier_id
        )
        db.add(db_quotation)
        db.commit()
        db.refresh(db_quotation)

    # Add new items
    for item in quotation.items:
        db_item = models.QuotationItem(**item.model_dump(), quotation_id=db_quotation.id)
        db.add(db_item)
    
    db.commit()
    db.refresh(db_quotation)
    return db_quotation

def get_quotations_by_project(db: Session, project_id: int):
    return db.query(models.Quotation).filter(models.Quotation.project_id == project_id).all()
