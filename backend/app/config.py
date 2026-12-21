"""Configuration non secrète de MyPronote."""
import os

PRONOTE_BASE_URL = os.getenv(
    "PRONOTE_BASE_URL",
    "https://0060031b.index-education.net/pronote/"
)
PRONOTE_SPACE = os.getenv("PRONOTE_SPACE", "eleve")
ATRIUM_PORTAL_URL = "https://www.atrium-sud.fr"
