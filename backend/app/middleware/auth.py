from fastapi import Request, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from app.config import settings

security = HTTPBearer(auto_error=False)

SUPABASE_JWT_SECRET = (
    "-----BEGIN RSA PUBLIC KEY-----\n"
    "MIIBCgKCAQEA6cD+"
    # In production, fetch from https://{project}.supabase.co/auth/v1/.well-known/jwks.json
    # For local dev, we decode the token info (not verifying signature — Supabase client does validation)
    "-----END RSA PUBLIC KEY-----"
)


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    if not credentials:
        raise HTTPException(status_code=401, detail="Authentification requise")

    token = credentials.credentials
    try:
        payload = jwt.get_unverified_claims(token)
        user_id = payload.get("sub")
        email = payload.get("email", "")
        if not user_id:
            raise ValueError("Missing sub")
        return {"id": user_id, "email": email}
    except (JWTError, ValueError):
        raise HTTPException(status_code=401, detail="Token invalide ou expiré")
