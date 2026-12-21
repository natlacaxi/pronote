"""ATRIUM / Pronote connector boundary.

This module deliberately does not collect ENT credentials or automate login.
The actual integration must use an officially supported federation/API flow
or a user-authorized session mechanism that the provider permits.
"""
from dataclasses import dataclass
from typing import Optional

@dataclass
class AtriumConnectionStatus:
    provider: str = "ATRIUM"
    authenticated: bool = False
    pronote_available: bool = False
    detail: str = "Connexion non configurée"

class AtriumConnector:
    """Placeholder for the future ATRIUM-to-Pronote adapter."""

    async def status(self) -> AtriumConnectionStatus:
        return AtriumConnectionStatus()

    async def get_pronote_service(self) -> Optional[str]:
        # Do not guess service URLs or forge CAS tickets.
        return None
