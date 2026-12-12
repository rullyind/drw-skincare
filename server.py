import json
import os
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal

import requests
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, FastAPI, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel
from pymongo import ReturnDocument
from pymongo.errors import DuplicateKeyError

load_dotenv(Path(__file__).resolve().parent / ".env")

try:  # launched as `backend.server`
    from backend.clerk_auth import clerk_router, require_user
except ModuleNotFoundError:  # launched from inside backend/ as `server`
    from clerk_auth import clerk_router, require_user

app = FastAPI(title="DRW Skincare")
api_router = APIRouter(prefix="/api")

db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]

# ---------------------------------------------------------------------------
# Roles (code, highest first). Each person's role is data in db.users.
# ---------------------------------------------------------------------------
ROLES = ["admin", "Manager", "Supervisor", "Consultant", "Umum"]
DEFAULT_ROLE = "Umum"
RETIRED_ROLES: dict = {}
RANK = {r: len(ROLES) - i for i, r in enumerate(ROLES)}
POSITIONS = ["Manager", "Supervisor", "Consultant", "Umum"]

# Which price columns each role may see: its own position and every position below it.
VISIBLE_PRICES = {
    "admin": ["Manager", "Supervisor", "Consultant", "Umum"],
    "Manager": ["Manager", "Supervisor", "Consultant", "Umum"],
    "Supervisor": ["Supervisor", "Consultant", "Umum"],
    "Consultant": ["Consultant", "Umum"],
    "Umum": ["Umum"],
}

ENV = "live" if os.environ.get("CLERK_PUBLISHABLE_KEY", "").startswith("pk_live_") else "preview"
IN_ENV = {"env": {"$in": [ENV, None]}}

PRICE_FILE = Path(__file__).resolve().parent / "data" / "price-tiers.json"
PRICES: dict = json.loads(PRICE_FILE.read_text(encoding="utf-8"))


def effective_role(role) -> str:
    role = RETIRED_ROLES.get(role, role)
    return role if role in ROLES else DEFAULT_ROLE


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


@app.on_event("startup")
async def startup():
    await db.users.create_index("user_id", unique=True)
    for old, new in RETIRED_ROLES.items():
        await db.users.update_many({"role": old}, {"$set": {"role": new}})


def _clerk_profile(user_id: str) -> dict:
    """One Clerk lookup on first sign-in: verified admin check + name/email for the admin list."""
    r = requests.get(
        f"https://api.clerk.com/v1/users/{user_id}",
        timeout=10,
        headers={"Authorization": f"Bearer {os.environ['CLERK_SECRET_KEY']}", "User-Agent": "emergent-app"},
    )
    r.raise_for_status()
    data = r.json()
    admins = {e.strip().lower() for e in os.environ.get("ADMIN_EMAIL", "").split(",") if e.strip()}
    emails = data.get("email_addresses") or []
    primary = next((e["email_address"] for e in emails if e.get("id") == data.get("primary_email_address_id")),
                   emails[0]["email_address"] if emails else "")
    is_admin = any(
        e["email_address"].lower() in admins and (e.get("verification") or {}).get("status") == "verified"
        for e in emails
    )
    name = " ".join(p for p in [data.get("first_name"), data.get("last_name")] if p) or primary
    return {"email": primary, "name": name, "is_admin": is_admin}


async def current_member(user: dict = Depends(require_user)) -> dict:
    uid = user["user_id"]
    member = await db.users.find_one({"user_id": uid}, {"_id": 0})
    if member is None or not member.get("role"):
        profile = _clerk_profile(uid)
        role = "admin" if profile["is_admin"] else DEFAULT_ROLE
        await db.users.update_one({"user_id": uid, "role": {"$in": [None, ""]}}, {"$set": {"role": role}})
        try:
            member = await db.users.find_one_and_update(
                {"user_id": uid},
                {"$setOnInsert": {"user_id": uid, "role": role, "email": profile["email"],
                                  "name": profile["name"], "created_at": now_iso()}},
                upsert=True, projection={"_id": 0}, return_document=ReturnDocument.AFTER,
            )
        except DuplicateKeyError:
            member = await db.users.find_one({"user_id": uid}, {"_id": 0})
    if member.get("env") != ENV:
        await db.users.update_one({"user_id": uid}, {"$set": {"env": ENV}})
    return {**member, "env": ENV, "role": effective_role(member["role"])}


def require_role(*roles: str):
    async def check(member: dict = Depends(current_member)) -> dict:
        if member["role"] not in roles:
            raise HTTPException(status_code=403, detail="Not allowed")
        return member
    return check


def public_member(m: dict) -> dict:
    role = effective_role(m.get("role"))
    return {
        "user_id": m["user_id"],
        "email": m.get("email", ""),
        "name": m.get("name", ""),
        "role": role,
        "requested_position": m.get("requested_position"),
        "request_status": m.get("request_status"),
        "requested_at": m.get("requested_at"),
        "created_at": m.get("created_at"),
    }


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------
class PositionRequestIn(BaseModel):
    position: Literal["Manager", "Supervisor", "Consultant"]


class RoleIn(BaseModel):
    role: str


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
@api_router.get("/health")
async def health():
    return {"status": "ok", "app": "drw-skincare"}


@api_router.get("/me")
async def me(member: dict = Depends(current_member)):
    return {**public_member(member), "visible_prices": VISIBLE_PRICES[member["role"]]}


@api_router.post("/me/position-request")
async def request_position(body: PositionRequestIn, member: dict = Depends(current_member)):
    if member["role"] == "admin":
        raise HTTPException(status_code=400, detail="Admin tidak perlu mengajukan posisi")
    await db.users.update_one(
        {"user_id": member["user_id"]},
        {"$set": {"requested_position": body.position, "request_status": "pending", "requested_at": now_iso()}},
    )
    updated = await db.users.find_one({"user_id": member["user_id"]}, {"_id": 0})
    return {**public_member(updated), "visible_prices": VISIBLE_PRICES[member["role"]]}


@api_router.get("/prices")
async def prices(member: dict = Depends(current_member)):
    """Only the price columns this member's role may see — the rest never leave the server."""
    visible = VISIBLE_PRICES[member["role"]]
    own = member["role"] if member["role"] in POSITIONS else "Umum"
    return {
        "currency": "IDR",
        "role": member["role"],
        "price_role": own,
        "visible_prices": visible,
        "products": {pid: {r: row[r] for r in visible} for pid, row in PRICES.items()},
    }


@api_router.get("/users")
async def list_users(admin: dict = Depends(require_role("admin"))):
    people = await db.users.find(IN_ENV, {"_id": 0}).sort("created_at", -1).to_list(2000)
    return {
        "roles": [r for r in ROLES if RANK[r] <= RANK[admin["role"]]],
        "users": [public_member(p) for p in people],
    }


@api_router.patch("/users/{user_id}/role")
async def set_role(user_id: str, body: RoleIn, admin: dict = Depends(require_role("admin"))):
    if body.role not in ROLES or RANK[body.role] > RANK[admin["role"]]:
        raise HTTPException(status_code=403, detail="Not allowed")
    target = await db.users.find_one({"user_id": user_id, **IN_ENV}, {"_id": 0})
    if target is None:
        raise HTTPException(status_code=404, detail="Not found")
    if (effective_role(target.get("role")) == "admin" and body.role != "admin"
            and await db.users.count_documents({"role": "admin", **IN_ENV}) <= 1):
        raise HTTPException(status_code=409, detail="Keep at least one admin")
    update = {"role": body.role}
    if target.get("request_status") == "pending":
        update["request_status"] = "approved"
    await db.users.update_one({"user_id": user_id}, {"$set": update})
    updated = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    return public_member(updated)


@api_router.post("/users/{user_id}/reject-request")
async def reject_request(user_id: str, admin: dict = Depends(require_role("admin"))):
    result = await db.users.update_one(
        {"user_id": user_id, "request_status": "pending", **IN_ENV},
        {"$set": {"request_status": "rejected"}},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    updated = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    return public_member(updated)


app.include_router(clerk_router)  # /api/clerk/config and /api/__clerk/*
app.include_router(api_router)
