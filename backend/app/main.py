from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api.routes.artworks import router as artworks_router
from .api.routes.contacts import router as contacts_router
from .api.routes.shows import router as shows_router
from .core.config import ALLOWED_ORIGINS, DATABASE_PATH
from .core.database import get_db, initialize_database
from .seed.artworks import seed_artworks
from .seed.contacts import seed_contacts
from .seed.shows import seed_shows


app = FastAPI(title="Studio Archive API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup() -> None:
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    initialize_database()
    seed_artworks()
    seed_shows()
    seed_contacts()
    with get_db() as connection:
        connection.execute("SELECT 1")


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


app.include_router(artworks_router)
app.include_router(shows_router)
app.include_router(contacts_router)
