from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import PRONOTE_BASE_URL, PRONOTE_SPACE, ATRIUM_PORTAL_URL

app = FastAPI(title="MyPronote API", version="0.5.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5500", "http://127.0.0.1:5500"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)

@app.get("/health")
def health():
    return {"status": "ok", "project": "MyPronote", "version": "0.5.0"}

@app.get("/api/v1/connection/config")
def connection_config():
    # Configuration non secrète uniquement : aucune collecte d'identifiants/cookies.
    return {
        "provider": "ATRIUM",
        "pronote_space": PRONOTE_SPACE,
        "pronote_base_url": PRONOTE_BASE_URL,
        "atrium_portal_url": ATRIUM_PORTAL_URL,
        "authenticated": False,
        "sync_enabled": False,
        "local_storage": "IndexedDB côté navigateur",
        "message": "Prototype local actif ; SSO et synchronisation Pronote non configurés."
    }
