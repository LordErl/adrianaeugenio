from fastapi import APIRouter, HTTPException, Request, Depends
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timezone
import logging

from database import supabase
from routes.auth import get_current_user

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/admin", tags=["admin"])

# --- Models ---
class MenuItemCreate(BaseModel):
    name: str
    category: str
    description: Optional[str] = None
    image: Optional[str] = None
    dietary: list = []
    featured: bool = False
    price: Optional[float] = None

class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    dietary: Optional[list] = None
    featured: Optional[bool] = None
    price: Optional[float] = None
    active: Optional[bool] = None

class TablewareCreate(BaseModel):
    name: str
    style: str
    description: Optional[str] = None
    image: Optional[str] = None
    items: list = []

class EventCreate(BaseModel):
    title: str
    category: str
    image: str
    description: Optional[str] = None

class TestimonialCreate(BaseModel):
    name: str
    role: Optional[str] = None
    text: str
    rating: int = 5

class CalendarBookingCreate(BaseModel):
    event_date: str
    title: Optional[str] = None
    status: str = "reservado"

# --- Menu Items CRUD ---
@router.get("/menu")
async def list_menu_items(request: Request):
    await get_current_user(request)
    result = supabase.table("menu_items").select("*").order("created_at", desc=True).execute()
    return result.data

@router.post("/menu")
async def create_menu_item(item: MenuItemCreate, request: Request):
    await get_current_user(request)
    data = item.model_dump()
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    data["updated_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("menu_items").insert(data).execute()
    return result.data[0] if result.data else {}

@router.put("/menu/{item_id}")
async def update_menu_item(item_id: str, item: MenuItemUpdate, request: Request):
    await get_current_user(request)
    data = {k: v for k, v in item.model_dump().items() if v is not None}
    data["updated_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("menu_items").update(data).eq("id", item_id).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Item not found")
    return result.data[0]

@router.delete("/menu/{item_id}")
async def delete_menu_item(item_id: str, request: Request):
    await get_current_user(request)
    supabase.table("menu_items").delete().eq("id", item_id).execute()
    return {"message": "Deleted"}

# --- Tableware CRUD ---
@router.get("/tableware")
async def list_tableware(request: Request):
    await get_current_user(request)
    result = supabase.table("tableware").select("*").order("created_at", desc=True).execute()
    return result.data

@router.post("/tableware")
async def create_tableware(item: TablewareCreate, request: Request):
    await get_current_user(request)
    data = item.model_dump()
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("tableware").insert(data).execute()
    return result.data[0] if result.data else {}

@router.delete("/tableware/{item_id}")
async def delete_tableware(item_id: str, request: Request):
    await get_current_user(request)
    supabase.table("tableware").delete().eq("id", item_id).execute()
    return {"message": "Deleted"}

# --- Events Gallery CRUD ---
@router.get("/events")
async def list_events(request: Request):
    await get_current_user(request)
    result = supabase.table("events_gallery").select("*").order("created_at", desc=True).execute()
    return result.data

@router.post("/events")
async def create_event(item: EventCreate, request: Request):
    await get_current_user(request)
    data = item.model_dump()
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("events_gallery").insert(data).execute()
    return result.data[0] if result.data else {}

@router.delete("/events/{item_id}")
async def delete_event(item_id: str, request: Request):
    await get_current_user(request)
    supabase.table("events_gallery").delete().eq("id", item_id).execute()
    return {"message": "Deleted"}

# --- Testimonials CRUD ---
@router.get("/testimonials")
async def list_testimonials(request: Request):
    await get_current_user(request)
    result = supabase.table("testimonials").select("*").order("created_at", desc=True).execute()
    return result.data

@router.post("/testimonials")
async def create_testimonial(item: TestimonialCreate, request: Request):
    await get_current_user(request)
    data = item.model_dump()
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("testimonials").insert(data).execute()
    return result.data[0] if result.data else {}

@router.delete("/testimonials/{item_id}")
async def delete_testimonial(item_id: str, request: Request):
    await get_current_user(request)
    supabase.table("testimonials").delete().eq("id", item_id).execute()
    return {"message": "Deleted"}

# --- Calendar Bookings CRUD ---
@router.get("/calendar")
async def list_bookings(request: Request):
    await get_current_user(request)
    result = supabase.table("calendar_bookings").select("*").order("event_date").execute()
    return result.data

@router.post("/calendar")
async def create_booking(item: CalendarBookingCreate, request: Request):
    await get_current_user(request)
    data = item.model_dump()
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    result = supabase.table("calendar_bookings").insert(data).execute()
    return result.data[0] if result.data else {}

@router.delete("/calendar/{item_id}")
async def delete_booking(item_id: str, request: Request):
    await get_current_user(request)
    supabase.table("calendar_bookings").delete().eq("id", item_id).execute()
    return {"message": "Deleted"}

# --- Leads Management ---
@router.get("/leads")
async def list_leads(request: Request):
    await get_current_user(request)
    result = supabase.table("leads").select("*").order("created_at", desc=True).execute()
    return result.data

@router.put("/leads/{lead_id}/status")
async def update_lead_status(lead_id: str, request: Request):
    await get_current_user(request)
    body = await request.json()
    status = body.get("status", "novo")
    result = supabase.table("leads").update({
        "status": status,
        "updated_at": datetime.now(timezone.utc).isoformat()
    }).eq("id", lead_id).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Lead not found")
    return result.data[0]

@router.delete("/leads/{lead_id}")
async def delete_lead(lead_id: str, request: Request):
    await get_current_user(request)
    supabase.table("leads").delete().eq("id", lead_id).execute()
    return {"message": "Deleted"}

# --- Dashboard Stats ---
@router.get("/stats")
async def get_stats(request: Request):
    await get_current_user(request)
    menu = supabase.table("menu_items").select("id", count="exact").execute()
    leads = supabase.table("leads").select("id", count="exact").execute()
    new_leads = supabase.table("leads").select("id", count="exact").eq("status", "novo").execute()
    bookings = supabase.table("calendar_bookings").select("id", count="exact").execute()
    testimonials = supabase.table("testimonials").select("id", count="exact").execute()
    
    return {
        "menu_items": menu.count or 0,
        "total_leads": leads.count or 0,
        "new_leads": new_leads.count or 0,
        "bookings": bookings.count or 0,
        "testimonials": testimonials.count or 0
    }
