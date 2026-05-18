from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float, Boolean, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    code = Column(String, unique=True, nullable=False)
    deadline = Column(DateTime, nullable=False)
    status = Column(String, default="OPEN")
    field_configs = Column(JSON, nullable=False, default={})
    created_at = Column(DateTime, server_default=func.now())

    quotations = relationship("Quotation", back_populates="project")

class Supplier(Base):
    __tablename__ = "suppliers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    access_token = Column(String, unique=True, nullable=False)

    quotations = relationship("Quotation", back_populates="supplier")

class Quotation(Base):
    __tablename__ = "quotations"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    supplier_id = Column(Integer, ForeignKey("suppliers.id"))
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    project = relationship("Project", back_populates="quotations")
    supplier = relationship("Supplier", back_populates="quotations")
    items = relationship("QuotationItem", back_populates="quotation")

class QuotationItem(Base):
    __tablename__ = "quotation_items"

    id = Column(Integer, primary_key=True, index=True)
    quotation_id = Column(Integer, ForeignKey("quotations.id"))
    category = Column(String, nullable=False)
    item_name = Column(String, nullable=False)
    price = Column(Float, default=0.0)
    is_custom = Column(Boolean, default=False)

    quotation = relationship("Quotation", back_populates="items")
