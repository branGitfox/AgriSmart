
from fastapi import FastAPI
# from guard import SecurityConfig, SecurityMiddleware
from starlette.middleware.cors import CORSMiddleware
from starlette.staticfiles import StaticFiles
from .database import database
from .database.models import models
from .router import user, role_page, auth
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=database.engine)

app.include_router(user.router)
app.include_router(role_page.router)
app.include_router(auth.router)

def root():
    return {"status": "ok"}



