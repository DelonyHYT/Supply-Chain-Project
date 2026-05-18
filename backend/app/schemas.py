from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional, Dict, Any

# QuotationItem Schemas
class QuotationItemBase(BaseModel):
    category: str
    item_name: str
    price: float
    is_custom: bool = False

class QuotationItemCreate(QuotationItemBase):
    pass

class QuotationItem(QuotationItemBase):
    id: int
    quotation_id: int

    class Config:
        from_attributes = True

# Quotation Schemas
class QuotationBase(BaseModel):
    project_id: int
    supplier_id: int

class QuotationCreate(QuotationBase):
    items: List[QuotationItemCreate]

class Quotation(QuotationBase):
    id: int
    updated_at: datetime
    items: List[QuotationItem] = []

    class Config:
        from_attributes = True

# Supplier Schemas
class SupplierBase(BaseModel):
    name: str

class SupplierCreate(SupplierBase):
    pass

class Supplier(SupplierBase):
    id: int
    access_token: str

    class Config:
        from_attributes = True

# Project Schemas
class ProjectBase(BaseModel):
    name: str
    code: str
    deadline: datetime
    field_configs: Dict[str, Any]

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
