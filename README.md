# CRM MVP Prototype

A clean, minimal Lead Management CRM built with Django REST Framework and React + TailwindCSS.

## Project Overview

This CRM manages the sales lead lifecycle from creation to closure. It demonstrates product thinking, system design, and practical implementation with a focus on clean architecture and professional code structure.

### Lifecycle Flow

Lead Created → Lead Assigned → Agent Contacts → Visit Scheduled → Visit Completed → Deal Closed/Lost

---

## Tech Stack

- **Backend**: Django 4.2 + Django REST Framework
- **Frontend**: React 19 + TailwindCSS + Chart.js
- **Database**: SQLite (MVP)
- **API Communication**: Axios
- **Charts**: Chart.js (react-chartjs-2)

---

## System Architecture

Simple layered architecture:

```
Frontend (React SPA)
    ↕ REST API
Backend (Django REST)
    ↕ ORM
Database (SQLite)
```

The project is modular with separate Django apps:
- `accounts` – Agent model
- `leads` – Lead and ActivityLog models
- `visits` – Visit model
- `analytics` – Dashboard statistics

---

## Database Schema

### Agent (accounts)
| Field | Type | Description |
|-------|------|-------------|
| id | AutoField | Primary key |
| name | CharField(200) | Full name |
| email | EmailField | Contact email |
| phone | CharField(20) | Optional phone |
| role | CharField(50) | e.g., Senior Agent |
| created_at | DateTimeField | Auto timestamp |

### Lead (leads)
| Field | Type | Description |
|-------|------|-------------|
| id | AutoField | Primary key |
| name | CharField(200) | Lead name |
| phone | CharField(20) | Phone number |
| email | EmailField | Email address |
| source | CharField(50) | Referral, Website, Facebook, Other |
| stage | CharField(50) | NEW, CONTACTED, VISIT_SCHEDULED, VISIT_DONE, CLOSED, LOST |
| assigned_agent | ForeignKey(Agent) | Optional agent assignment |
| created_at | DateTimeField | Auto timestamp |
| notes | TextField | Free-form notes |
| score | IntegerField | Calculated from source |

### Visit (visits)
| Field | Type | Description |
|-------|------|-------------|
| id | AutoField | Primary key |
| lead | ForeignKey(Lead) | Linked lead |
| agent | ForeignKey(Agent) | Assigned agent |
| visit_date | DateField | Date of visit |
| visit_time | TimeField | Time of visit |
| location | CharField(255) | Location string |
| status | CharField(20) | SCHEDULED, COMPLETED, CANCELLED |
| created_at | DateTimeField | Auto timestamp |

### ActivityLog (leads)
| Field | Type | Description |
|-------|------|-------------|
| id | AutoField | Primary key |
| lead | ForeignKey(Lead) | Related lead |
| action | CharField(100) | Action performed |
| timestamp | DateTimeField | Auto timestamp |
| notes | TextField | Optional details |

---

## API Endpoints

### Leads
- `GET /api/leads/` – List all leads (with activity_logs)
- `POST /api/leads/` – Create new lead
- `GET /api/leads/{id}/` – Retrieve lead details
- `PUT /api/leads/{id}/` – Update lead
- `PUT /api/leads/{id}/assign/` – Assign agent (body: `{ agent_id: number }`)
- `PUT /api/leads/{id}/stage/` – Update stage (body: `{ stage: string }`)

### Agents
- `GET /api/agents/` – List agents (standard ModelViewSet)

### Visits
- `GET /api/visits/` – List visits
- `POST /api/visits/` – Create visit
- `PUT /api/visits/{id}/` – Update visit
- `DELETE /api/visits/{id}/` – Delete visit

### Dashboard
- `GET /api/dashboard` – Returns JSON:
```json
{
  "total_leads": 120,
  "leads_by_stage": { "NEW": 30, "CONTACTED": 25, ... },
  "visits_today": 5,
  "closed_deals": 45
}
```

---

## Frontend UI Structure

### Layout
- **Sidebar Navigation** – Switch between modules
- **Main Content Area** – Responsive grid

### Pages

#### Dashboard
- KPI Cards: Total Leads, Visits Today, Closed Deals, Conversion Rate
- Charts:
  - Pie chart: Leads by Stage
  - Line chart: Daily Lead Inflow

#### Leads
- Table view with columns: Name, Phone, Source, Agent, Stage, Score, Actions
- Actions:
  - View details (modal with activity timeline)
  - Edit lead
  - Assign agent (dropdown if unassigned)
  - Schedule Visit

#### Pipeline (Kanban)
- Columns: New → Contacted → Visit Scheduled → Visit Done → Closed → Lost
- Drag & drop cards between columns (updates stage via API)
- Each card shows: Name, Phone badge, Source badge, Score, Assigned agent

#### Visits
- Table view: Lead, Agent, Date, Time, Location, Status
- Status badges for quick scanning

---

## Intelligent Features

### 1. Lead Intelligence Score
Automatically calculated based on lead source:
- Referral → 10
- Website → 7
- Facebook → 5
- Other → 0

Displayed in leads table and detail view.

### 2. Activity Timeline
Chronological log of lead events (stored in `ActivityLog`):
- Lead Created
- Agent Assigned
- Visit Scheduled
- Stage Updates

Visible in the Lead Detail modal.

---

## Setup Instructions

### 1. Backend

```bash
cd backend   # crm_project folder
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py createsuperuser  # optional for admin
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

### 2. Frontend

```bash
cd crm-frontend
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

The Vite dev server proxies `/api` requests to Django at port 8000.

---

## Admin Interface

Django admin is enabled at `/admin/`. You can manage Agents, Leads, Visits, and Activity Logs directly.

Create a superuser:
```bash
python manage.py createsuperuser
---

## Theme

Colors: Black and Red (primary red-600). Tailwind config extends `primary` palette, UI uses red for primary actions and highlights.

---

## Subtle Author Signature

Footer in sidebar:

```
CRM MVP Prototype
Designed and conceptualized by Swarnav
```

---

## Notes

- This is an MVP demonstration. No authentication, no complex business logic.
- Uses Django's SQLite for simplicity.
- Frontend is a single-page React app with client-side routing.
- All API interactions are direct and synchronous (no caching, optimistic UI).
- Responsive design using Tailwind's grid and flex utilities.

---

Enjoy exploring the CRM! 🎯
