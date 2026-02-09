# API Contracts - Adriana Eugênio Buffet

## Database: Supabase (PostgreSQL)
- URL: `SUPABASE_URL` from backend/.env
- Key: `SUPABASE_KEY` from backend/.env

## Tables
| Table | Purpose |
|-------|---------|
| menu_items | Cardápio autoral |
| tableware | Louças e acessórios |
| events_gallery | Galeria de eventos |
| testimonials | Depoimentos |
| leads | Orçamentos/leads do formulário |
| calendar_bookings | Datas reservadas |
| chat_messages | Histórico do chat IA |
| users | Usuários admin |
| user_sessions | Sessões de login |

## Public APIs (no auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/menu | Menu items (active) |
| GET | /api/tableware | Tableware collections (active) |
| GET | /api/events | Gallery events (active) |
| GET | /api/testimonials | Testimonials (active) |
| GET | /api/calendar/booked | Booked dates |
| POST | /api/leads | Create lead from quote form |
| POST | /api/chat | AI chat assistant |

## Admin APIs (auth required via cookie/header)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/auth/me | Get current user |
| POST | /api/auth/session | Exchange session_id for token |
| POST | /api/auth/logout | Logout |
| GET | /api/admin/stats | Dashboard stats |
| GET/POST | /api/admin/menu | List/Create menu items |
| PUT/DELETE | /api/admin/menu/:id | Update/Delete menu item |
| GET/POST | /api/admin/tableware | List/Create tableware |
| GET/POST | /api/admin/events | List/Create gallery events |
| GET/POST | /api/admin/testimonials | List/Create testimonials |
| GET/POST | /api/admin/calendar | List/Create bookings |
| GET | /api/admin/leads | List leads |
| PUT | /api/admin/leads/:id/status | Update lead status |

## Frontend-Backend Integration
- Landing page fetches from public APIs; falls back to mock data if empty
- Admin panel uses auth-protected admin APIs
- Chat widget connects to /api/chat (Gemini AI via Emergent LLM Key)
- Quote form POSTs to /api/leads for lead capture
