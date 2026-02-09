from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel
from datetime import datetime, timezone, timedelta
import uuid
import httpx
import logging

from database import supabase

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["auth"])

class SessionRequest(BaseModel):
    session_id: str


@router.post("/session")
async def create_session(req: SessionRequest, response: Response):
    """Exchange Emergent Auth session_id for a session token"""
    try:
        # Call Emergent Auth to get user data
        async with httpx.AsyncClient() as client:
            auth_response = await client.get(
                "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
                headers={"X-Session-ID": req.session_id}
            )
        
        if auth_response.status_code != 200:
            raise HTTPException(status_code=401, detail="Invalid session")
        
        user_data = auth_response.json()
        email = user_data.get("email")
        name = user_data.get("name")
        picture = user_data.get("picture")
        session_token = user_data.get("session_token")
        
        if not email or not session_token:
            raise HTTPException(status_code=401, detail="Invalid user data")
        
        # Check if user exists in Supabase
        existing = supabase.table("users").select("*").eq("email", email).execute()
        
        if existing.data:
            user_id = existing.data[0]["user_id"]
            # Update user info
            supabase.table("users").update({
                "name": name,
                "picture": picture
            }).eq("user_id", user_id).execute()
        else:
            # Create new user
            user_id = f"user_{uuid.uuid4().hex[:12]}"
            supabase.table("users").insert({
                "user_id": user_id,
                "email": email,
                "name": name,
                "picture": picture,
                "is_admin": True
            }).execute()
        
        # Create session
        expires_at = datetime.now(timezone.utc) + timedelta(days=7)
        supabase.table("user_sessions").insert({
            "user_id": user_id,
            "session_token": session_token,
            "expires_at": expires_at.isoformat()
        }).execute()
        
        # Set httpOnly cookie
        response.set_cookie(
            key="session_token",
            value=session_token,
            httponly=True,
            secure=True,
            samesite="none",
            path="/",
            max_age=7 * 24 * 60 * 60
        )
        
        return {
            "user_id": user_id,
            "email": email,
            "name": name,
            "picture": picture,
            "is_admin": True
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Auth error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


async def get_current_user(request: Request):
    """Get current user from session token"""
    token = request.cookies.get("session_token")
    if not token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header[7:]
    
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Look up session
    session = supabase.table("user_sessions").select("*").eq("session_token", token).execute()
    
    if not session.data:
        raise HTTPException(status_code=401, detail="Invalid session")
    
    session_data = session.data[0]
    
    # Check expiry
    expires_at = datetime.fromisoformat(session_data["expires_at"].replace("Z", "+00:00"))
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=401, detail="Session expired")
    
    # Get user
    user = supabase.table("users").select("*").eq("user_id", session_data["user_id"]).execute()
    
    if not user.data:
        raise HTTPException(status_code=401, detail="User not found")
    
    return user.data[0]


@router.get("/me")
async def get_me(request: Request):
    """Get current authenticated user"""
    user = await get_current_user(request)
    return user


@router.post("/logout")
async def logout(request: Request, response: Response):
    """Logout and clear session"""
    token = request.cookies.get("session_token")
    if token:
        supabase.table("user_sessions").delete().eq("session_token", token).execute()
    
    response.delete_cookie(
        key="session_token",
        path="/",
        secure=True,
        samesite="none"
    )
    return {"message": "Logged out"}
