from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

# Load environment variables from .env file
load_dotenv()

from .database import engine
from . import models
from .routers import projects, suppliers

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Supplier Quotation System API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific frontend origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects.router)
app.include_router(suppliers.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Supplier Quotation System API"}
