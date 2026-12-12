import os
import httpx
import pytest

API_BASE = "http://localhost:8001"
CLERK_API = "https://api.clerk.com/v1"

# Seeded Clerk test user (from memory/test_credentials.md) - never modified by tests.
CONSULTANT_USER_ID = "user_3NMZo4KqKHeHW2wgFB3FLGYEZPK"
CONSULTANT_EMAIL = "drw.consultant+clerk_test@example.com"


def _clerk_secret():
    # Read directly from backend/.env, same source the running server uses.
    env_path = os.path.join(os.path.dirname(__file__), "..", ".env")
    with open(env_path) as f:
        for line in f:
            if line.startswith("CLERK_SECRET_KEY"):
                return line.split("=", 1)[1].strip().strip('"')
    raise RuntimeError("CLERK_SECRET_KEY not found in backend/.env")


@pytest.fixture(scope="session")
def clerk_secret():
    return _clerk_secret()


@pytest.fixture()
def consultant_session_token(clerk_secret):
    """Mint a fresh short-lived Clerk session JWT for the seeded Consultant test user.

    Uses the Clerk Backend API (sessions) directly - does not touch any app data,
    does not modify the seeded user, and the session/token are Clerk-side only.
    """
    headers = {"Authorization": f"Bearer {clerk_secret}", "Content-Type": "application/json"}
    with httpx.Client(timeout=30) as client:
        sess = client.post(
            f"{CLERK_API}/sessions", headers=headers, json={"user_id": CONSULTANT_USER_ID}
        )
        sess.raise_for_status()
        session_id = sess.json()["id"]
        tok = client.post(f"{CLERK_API}/sessions/{session_id}/tokens", headers=headers)
        tok.raise_for_status()
        return tok.json()["jwt"]
