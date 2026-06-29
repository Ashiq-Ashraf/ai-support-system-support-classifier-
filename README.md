# 🤖 AI Support Ticket Classifier

A full-stack support platform where customers submit complaints via a React frontend, with tickets **auto-classified by OpenAI** for priority, category, and sentiment. Includes an admin dashboard with real-time filters, an Express backend with PostgreSQL, and webhook support.

---

## 📸 Features

| Feature | Description |
|---|---|
| ⚡ AI Classification | OpenAI GPT-4o-mini classifies every ticket for priority, category, and sentiment instantly |
| 🎯 Smart Priority | Critical → High → Medium → Low, auto-detected from ticket content |
| 💬 Sentiment Analysis | Positive / Neutral / Negative / Very Negative with emoji tags |
| 📊 Admin Dashboard | Stats cards, category pie chart, sentiment bar chart |
| 🔍 Real-time Filters | Filter by status, priority, category, sentiment + full-text search |
| 📋 Ticket Detail | Full AI analysis, suggested response template, status management |
| 🔗 Webhook Support | Auto-forward new tickets to any external URL (Slack, Zapier, etc.) |
| 🔒 Admin Auth | Bearer token authentication for the admin panel |

---

## 🏗️ Tech Stack

```
Frontend:  React 18 + Vite + Tailwind CSS + Recharts
Backend:   Node.js + Express
Database:  PostgreSQL
AI:        OpenAI API (gpt-4o-mini)
```

---

## 📁 Project Structure

```
ai-support-ticket-classifier/
├── backend/
│   ├── src/
│   │   ├── app.js                    # Express server entry point
│   │   ├── config/
│   │   │   ├── database.js           # PostgreSQL pool connection
│   │   │   ├── migrate.js            # Database migration script
│   │   │   └── seed.js               # Sample data seeder
│   │   ├── controllers/
│   │   │   └── ticket.controller.js  # Request handlers
│   │   ├── middleware/
│   │   │   └── auth.middleware.js    # Admin token auth
│   │   ├── models/
│   │   │   └── ticket.model.js       # DB queries
│   │   ├── routes/
│   │   │   └── ticket.routes.js      # API route definitions
│   │   └── services/
│   │       ├── openai.service.js     # AI classification logic
│   │       └── webhook.service.js    # Webhook delivery
│   ├── .env                          # Environment variables (git-ignored)
│   ├── .env.example                  # Template for env variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                   # Router setup
│   │   ├── main.jsx                  # React entry point
│   │   ├── index.css                 # Tailwind + custom styles
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Admin auth state
│   │   ├── services/
│   │   │   └── api.js                # Axios API calls
│   │   ├── utils/
│   │   │   └── badges.js             # Badge config maps
│   │   ├── components/
│   │   │   ├── shared/Badge.jsx      # Reusable badge components
│   │   │   ├── customer/
│   │   │   │   └── TicketForm.jsx    # Customer submission form
│   │   │   └── admin/
│   │   │       ├── LoginForm.jsx     # Admin login
│   │   │       ├── StatsCards.jsx    # KPI cards
│   │   │       ├── CategoryChart.jsx # Recharts pie chart
│   │   │       ├── TicketFilters.jsx # Filter bar
│   │   │       └── TicketTable.jsx   # Paginated ticket list
│   │   └── pages/
│   │       ├── CustomerPage.jsx      # Public ticket submission page
│   │       ├── AdminDashboard.jsx    # Admin overview page
│   │       └── TicketDetail.jsx      # Single ticket view
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── database/
│   ├── schema.sql                    # Full schema with CREATE DATABASE
│   └── schema_tables.sql             # Tables only (used by migrate script)
│
└── README.md
```

---

## 🚀 Getting Started (Step-by-Step)

### Prerequisites

Make sure you have these installed:

- **Node.js** v18+ → [nodejs.org](https://nodejs.org)
- **PostgreSQL** v14+ → [postgresql.org](https://www.postgresql.org/download/)
- **OpenAI API Key** → [platform.openai.com](https://platform.openai.com/api-keys)

Check versions:
```bash
node --version    # should be v18+
psql --version    # should be 14+
```

---

### Step 1 — Clone / Navigate to Project

```bash
cd "AI Support System Ticket Classifier"
```

---

### Step 2 — Set Up PostgreSQL

Make sure PostgreSQL is running:

```bash
# Ubuntu/Debian
sudo service postgresql start

# macOS (Homebrew)
brew services start postgresql@14

# Check it's running
psql -U postgres -c "SELECT version();"
```

Create the database:

```bash
psql -U postgres -c "CREATE DATABASE ai_support_tickets;"
```

Run the schema (creates tables, indexes, triggers):

```bash
psql -U postgres -d ai_support_tickets -f database/schema_tables.sql
```

---

### Step 3 — Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development

# PostgreSQL (update with your credentials)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ai_support_tickets
DB_USER=postgres
DB_PASSWORD=your_postgres_password   ← CHANGE THIS

# OpenAI (required for AI classification)
OPENAI_API_KEY=sk-your-key-here      ← CHANGE THIS
OPENAI_MODEL=gpt-4o-mini

# Admin token (use for dashboard login)
ADMIN_TOKEN=admin-secret-token-123   ← CHANGE THIS to something secure

# Leave these as-is for local dev
FRONTEND_URL=http://localhost:5173
WEBHOOK_URL=
```

---

### Step 4 — Install & Start Backend

```bash
cd backend
npm install
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ PostgreSQL connected
```

Test it:
```bash
curl http://localhost:5000/health
# {"status":"ok","timestamp":"..."}
```

---

### Step 5 — Seed Sample Data (Optional)

```bash
cd backend
node src/config/seed.js
# ✅ Seeded 3 sample tickets
```

---

### Step 6 — Install & Start Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in 300ms
  ➜  Local:   http://localhost:5173/
```

---

### Step 7 — Open the App

| URL | Description |
|---|---|
| `http://localhost:5173/` | Customer ticket submission form |
| `http://localhost:5173/admin` | Admin dashboard (requires token) |

**Admin login**: Use the `ADMIN_TOKEN` value from your `.env` file (default: `admin-secret-token-123`)

---

## 🔌 API Reference

### Public Endpoints

#### `POST /api/tickets` — Submit a ticket

```bash
curl -X POST http://localhost:5000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "subject": "Cannot login to my account",
    "description": "I have been trying to login for the past hour but keep getting an error..."
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Ticket submitted successfully",
  "ticket": {
    "id": "uuid-here",
    "ticket_number": 1,
    "subject": "Cannot login to my account",
    "priority": "high",
    "category": "account",
    "status": "open",
    "created_at": "2024-01-01T10:00:00Z"
  }
}
```

---

### Admin Endpoints (require `Authorization: Bearer <ADMIN_TOKEN>`)

#### `GET /api/tickets/stats` — Dashboard statistics

```bash
curl http://localhost:5000/api/tickets/stats \
  -H "Authorization: Bearer admin-secret-token-123"
```

#### `GET /api/tickets` — List tickets with filters

```bash
curl "http://localhost:5000/api/tickets?status=open&priority=high&page=1&limit=20" \
  -H "Authorization: Bearer admin-secret-token-123"
```

**Query parameters:**

| Param | Values | Description |
|---|---|---|
| `status` | `open`, `in_progress`, `resolved`, `closed` | Filter by status |
| `priority` | `critical`, `high`, `medium`, `low` | Filter by priority |
| `category` | `billing`, `technical`, `account`, `general`, `refund`, `shipping`, `other` | Filter by category |
| `sentiment` | `positive`, `neutral`, `negative`, `very_negative` | Filter by sentiment |
| `search` | any string | Search in subject, name, email, description |
| `sortBy` | `created_at`, `priority`, `ticket_number` | Sort column |
| `sortOrder` | `ASC`, `DESC` | Sort direction |
| `page` | number | Page number (default: 1) |
| `limit` | number (max 100) | Items per page (default: 20) |

#### `GET /api/tickets/:id` — Get single ticket

```bash
curl http://localhost:5000/api/tickets/<uuid> \
  -H "Authorization: Bearer admin-secret-token-123"
```

#### `PATCH /api/tickets/:id/status` — Update ticket status

```bash
curl -X PATCH http://localhost:5000/api/tickets/<uuid>/status \
  -H "Authorization: Bearer admin-secret-token-123" \
  -H "Content-Type: application/json" \
  -d '{"status": "resolved"}'
```

#### `DELETE /api/tickets/:id` — Delete a ticket

```bash
curl -X DELETE http://localhost:5000/api/tickets/<uuid> \
  -H "Authorization: Bearer admin-secret-token-123"
```

---

## 🤖 AI Classification Details

When a ticket is submitted, the backend sends it to OpenAI GPT-4o-mini with a structured prompt. The AI returns:

| Field | Type | Values |
|---|---|---|
| `priority` | string | `critical`, `high`, `medium`, `low` |
| `category` | string | `billing`, `technical`, `account`, `general`, `refund`, `shipping`, `other` |
| `sentiment` | string | `positive`, `neutral`, `negative`, `very_negative` |
| `confidence_score` | float (0–1) | Model's confidence in classification |
| `ai_summary` | string | 1-2 sentence issue summary |
| `tags` | string[] | 2-5 keyword tags |
| `suggested_response` | string | Suggested agent reply |
| `assigned_team` | string | `billing-team`, `tech-support`, `account-management`, `general-support`, `logistics` |

**Priority logic:**
- `critical` — system down, data loss, security breach, payment failed
- `high` — major feature broken, significant business impact
- `medium` — partial issue, workaround exists
- `low` — minor issue, question, feature request

---

## 🔗 Webhook Configuration

To forward new tickets to an external system (Slack, Zapier, n8n, etc.):

1. Set `WEBHOOK_URL` in `backend/.env`
2. Optionally set `WEBHOOK_SECRET` for verification

**Payload sent:**
```json
{
  "event": "ticket.created",
  "timestamp": "2024-01-01T10:00:00Z",
  "ticket": {
    "id": "uuid",
    "ticket_number": 42,
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "subject": "...",
    "priority": "high",
    "category": "technical",
    "sentiment": "negative",
    "assigned_team": "tech-support",
    "ai_summary": "...",
    "tags": ["login-issue", "urgent"]
  }
}
```

The webhook is sent with header `X-Webhook-Secret: <your-secret>` for validation.

---

## 🗄️ Database Schema

```sql
tickets
├── id                UUID PRIMARY KEY
├── ticket_number     SERIAL (auto-increment)
├── customer_name     VARCHAR(255)
├── customer_email    VARCHAR(255)
├── subject           VARCHAR(500)
├── description       TEXT
├── priority          ENUM: low|medium|high|critical
├── category          ENUM: billing|technical|account|general|refund|shipping|other
├── sentiment         ENUM: positive|neutral|negative|very_negative
├── confidence_score  DECIMAL(4,3)
├── ai_summary        TEXT
├── tags              TEXT[]
├── suggested_response TEXT
├── status            ENUM: open|in_progress|resolved|closed
├── assigned_team     VARCHAR(100)
├── webhook_sent      BOOLEAN
├── webhook_sent_at   TIMESTAMP
├── created_at        TIMESTAMP WITH TIME ZONE
├── updated_at        TIMESTAMP WITH TIME ZONE (auto-updated by trigger)
└── resolved_at       TIMESTAMP WITH TIME ZONE
```

---

## 🛠️ Troubleshooting

### "Cannot connect to PostgreSQL"
- Make sure PostgreSQL is running: `sudo service postgresql start`
- Verify credentials in `.env` match your PostgreSQL setup
- Try: `psql -U postgres -c "\l"` to list databases

### "OpenAI API error"
- Check your `OPENAI_API_KEY` in `.env` is valid and has credits
- The app falls back to default classification if OpenAI fails — tickets still get saved

### "401 Unauthorized" on admin panel
- Make sure the token in the login form exactly matches `ADMIN_TOKEN` in `backend/.env`
- Try clearing localStorage and logging in again

### CORS errors in browser
- Ensure `FRONTEND_URL=http://localhost:5173` is set in `backend/.env`
- Restart the backend after changing `.env`

### Rate limiting (429 error)
- The ticket submission endpoint is rate-limited to **10 requests per 15 minutes per IP** in development
- Wait 15 minutes or restart the backend to reset

---

## 📦 npm Scripts Reference

### Backend
```bash
npm run dev          # Start with hot-reload (nodemon)
npm start            # Start without hot-reload
npm run db:migrate   # Create DB and run schema
npm run db:seed      # Insert sample tickets
```

### Frontend
```bash
npm run dev          # Start Vite dev server (port 5173)
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## 🌐 Production Deployment Notes

1. **Backend**: Deploy to Railway, Render, or any Node.js host. Set all env vars in the platform dashboard.
2. **Frontend**: Run `npm run build` and deploy the `dist/` folder to Vercel, Netlify, or similar.
3. **Database**: Use a managed PostgreSQL service (Supabase, Railway, Neon, AWS RDS).
4. **Security**: Change `ADMIN_TOKEN` to a long random string. Consider JWT for production.
5. **CORS**: Update `FRONTEND_URL` to your deployed frontend URL.

---

## 📄 License

MIT — Free to use and modify.
