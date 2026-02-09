from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timezone
import logging

from database import supabase

logger = logging.getLogger(__name__)

router = APIRouter(tags=["public"])


@router.get("/menu")
async def get_menu():
    """Get all active menu items"""
    result = supabase.table("menu_items").select("*").eq("active", True).order("created_at").execute()
    return result.data


@router.get("/tableware")
async def get_tableware():
    """Get all active tableware collections"""
    result = supabase.table("tableware").select("*").eq("active", True).order("created_at").execute()
    return result.data


@router.get("/events")
async def get_events():
    """Get all active event gallery items"""
    result = supabase.table("events_gallery").select("*").eq("active", True).order("created_at", desc=True).execute()
    return result.data


@router.get("/testimonials")
async def get_testimonials():
    """Get all active testimonials"""
    result = supabase.table("testimonials").select("*").eq("active", True).order("created_at", desc=True).execute()
    return result.data


@router.get("/calendar/booked")
async def get_booked_dates():
    """Get all booked dates"""
    result = supabase.table("calendar_bookings").select("event_date,status").execute()
    return result.data


class LeadCreate(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    event_type: Optional[str] = None
    guests: Optional[int] = None
    event_date: Optional[str] = None
    location: Optional[str] = None
    service_type: Optional[str] = None
    include_tableware: bool = False
    observations: Optional[str] = None


@router.post("/leads")
async def create_lead(lead: LeadCreate):
    """Create a new lead from the quote form"""
    data = lead.model_dump()
    data["status"] = "novo"
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    data["updated_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("leads").insert(data).execute()
    return {"message": "Orçamento recebido com sucesso!", "id": result.data[0]["id"] if result.data else None}
