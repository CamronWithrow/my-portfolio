import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from .database import engine, Base
from .routers import contact, analytics

load_dotenv()

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Portfolio API")

origins = [
    "http://localhost:5173",
    os.getenv("FRONTEND_ORIGIN", ""),
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o for o in origins if o],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact.router)
app.include_router(analytics.router)


@app.get("/health")
def health():
    return {"status": "ok"}
