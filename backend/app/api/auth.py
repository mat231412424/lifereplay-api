from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel

from app.middleware.auth import get_current_user

router = APIRouter()


class RegisterRequest(BaseModel):
    email: str
    password: str
    full_name: str = ""


class LoginRequest(BaseModel):
    email: str
    password: str


class UpdateProfileRequest(BaseModel):
    full_name: str | None = None
    timezone: str | None = None


@router.post("/register")
async def register(data: RegisterRequest, request: Request):
    from supabase import create_client
    from app.config import settings

    client = create_client(settings.supabase_url, settings.supabase_anon_key)
    try:
        result = client.auth.sign_up({
            "email": data.email,
            "password": data.password,
            "options": {"data": {"full_name": data.full_name}},
        })
        return {"user_id": result.user.id, "email": data.email}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/login")
async def login(data: LoginRequest):
    from supabase import create_client
    from app.config import settings

    client = create_client(settings.supabase_url, settings.supabase_anon_key)
    try:
        result = client.auth.sign_in_with_password({
            "email": data.email,
            "password": data.password,
        })
        return {
            "access_token": result.session.access_token,
            "refresh_token": result.session.refresh_token,
            "user": {"id": result.user.id, "email": result.user.email},
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail="Email ou mot de passe invalide")


@router.get("/me")
async def get_profile(user: dict = Depends(get_current_user)):
    return {
        "id": user["id"],
        "email": user["email"],
        "plan": "free",
        "full_name": "",
    }


@router.put("/me")
async def update_profile(data: UpdateProfileRequest, user: dict = Depends(get_current_user)):
    return {"status": "updated"}
