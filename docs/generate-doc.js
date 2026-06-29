const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  Table, TableRow, TableCell, WidthType, AlignmentType,
  BorderStyle, ShadingType, convertInchesToTwip, PageBreak,
  HorizontalPositionAlign, VerticalPositionAlign, Header,
  Footer, PageNumber, NumberFormat, UnderlineType,
} = require('docx');
const fs = require('fs');

// ─── helpers ────────────────────────────────────────────────────────────────
const h1 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_1,
  spacing: { before: 360, after: 120 },
  border: { bottom: { color: '2563EB', size: 8, space: 4, style: BorderStyle.SINGLE } },
  run: { color: '1E3A8A', bold: true },
});

const h2 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_2,
  spacing: { before: 280, after: 80 },
  run: { color: '1D4ED8' },
});

const h3 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_3,
  spacing: { before: 200, after: 60 },
  run: { color: '374151' },
});

const body = (text, opts = {}) => new Paragraph({
  children: [new TextRun({ text, size: 22, color: '374151', ...opts })],
  spacing: { after: 100 },
});

const bold = (text, color = '111827') => new Paragraph({
  children: [new TextRun({ text, bold: true, size: 22, color })],
  spacing: { after: 80 },
});

const bullet = (text, level = 0) => new Paragraph({
  text, bullet: { level },
  spacing: { after: 60 },
  run: { size: 22, color: '374151' },
});

const code = (text) => new Paragraph({
  children: [new TextRun({ text, font: 'Courier New', size: 20, color: '1E3A8A' })],
  spacing: { after: 40 },
  shading: { type: ShadingType.SOLID, color: 'EFF6FF', fill: 'EFF6FF' },
  indent: { left: convertInchesToTwip(0.3) },
  border: {
    left: { color: '3B82F6', size: 16, space: 4, style: BorderStyle.SINGLE },
  },
});

const gap = (lines = 1) => new Paragraph({ text: '', spacing: { after: lines * 80 } });

const hr = () => new Paragraph({
  text: '',
  border: { bottom: { color: 'E5E7EB', size: 4, space: 2, style: BorderStyle.SINGLE } },
  spacing: { before: 120, after: 120 },
});

const tableHeader = (cells) => new TableRow({
  tableHeader: true,
  children: cells.map(c => new TableCell({
    children: [new Paragraph({
      children: [new TextRun({ text: c, bold: true, size: 20, color: 'FFFFFF' })],
      alignment: AlignmentType.CENTER,
    })],
    shading: { type: ShadingType.SOLID, color: '1D4ED8', fill: '1D4ED8' },
    margins: { top: 80, bottom: 80, left: 100, right: 100 },
  })),
});

const tableRow = (cells, shade = false) => new TableRow({
  children: cells.map((c, i) => new TableCell({
    children: [new Paragraph({
      children: [new TextRun({ text: c, size: 20, color: '374151', bold: i === 0 })],
    })],
    shading: shade ? { type: ShadingType.SOLID, color: 'F9FAFB', fill: 'F9FAFB' } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
  })),
});

// ─── document ────────────────────────────────────────────────────────────────
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: 'Calibri', size: 22, color: '1F2937' } },
    },
  },
  sections: [{
    properties: { page: { margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
    children: [
      // ── COVER ──────────────────────────────────────────────────────────────
      new Paragraph({
        children: [new TextRun({ text: '🤖', size: 96 })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 1200, after: 200 },
      }),
      new Paragraph({
        children: [new TextRun({ text: 'AI Support Ticket Classifier', bold: true, size: 56, color: '1E3A8A' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
      }),
      new Paragraph({
        children: [new TextRun({ text: 'Full-Stack Project Documentation', size: 28, color: '6B7280' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
      }),
      new Paragraph({
        children: [new TextRun({ text: 'Node.js  •  React  •  PostgreSQL  •  OpenAI GPT-4o-mini', size: 24, color: '3B82F6' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 },
      }),
      new Paragraph({
        children: [new TextRun({ text: 'Version 1.0  |  June 2026', size: 20, color: '9CA3AF' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 1600 },
      }),

      // ── TABLE OF CONTENTS ──────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('📋 Table of Contents'),
      ...[
        '1.  Project Overview',
        '2.  Tech Stack',
        '3.  Project Structure',
        '4.  Features & Capabilities',
        '5.  How to Run the Project',
        '6.  API Reference',
        '7.  Database Schema',
        '8.  AI Classification Logic',
        '9.  Sample Test Cases',
        '10. Admin Dashboard Guide',
        '11. Webhook Configuration',
        '12. Troubleshooting',
      ].map(t => bullet(t)),

      // ── 1. OVERVIEW ────────────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('1. Project Overview'),
      body('The AI Support Ticket Classifier is a full-stack web application that allows customers to submit support complaints through a clean React frontend. Each ticket is automatically analyzed by OpenAI\'s GPT-4o-mini to determine its priority level, category, sentiment, and suggested routing — in real time.'),
      gap(),
      body('Admins get a dedicated dashboard with statistics, charts, filters, and per-ticket detail views including the AI\'s suggested response template.'),
      gap(),

      h2('Key Highlights'),
      bullet('Customers submit tickets via a simple, guided form'),
      bullet('OpenAI classifies each ticket automatically (no manual tagging needed)'),
      bullet('Admin dashboard shows real-time stats, charts, and filterable ticket list'),
      bullet('Webhook support routes tickets to Slack, Zapier, or any external system'),
      bullet('RESTful Express API with PostgreSQL persistence'),
      bullet('Bearer token authentication protecting admin routes'),

      // ── 2. TECH STACK ──────────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('2. Tech Stack'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Layer', 'Technology', 'Purpose']),
          tableRow(['Frontend', 'React 18 + Vite', 'Customer form & admin dashboard UI']),
          tableRow(['Styling', 'Tailwind CSS + Recharts', 'Responsive design + charts'], true),
          tableRow(['Backend', 'Node.js + Express', 'REST API server']),
          tableRow(['Database', 'PostgreSQL 18', 'Ticket persistence & analytics'], true),
          tableRow(['AI Engine', 'OpenAI GPT-4o-mini', 'Ticket classification & summarization']),
          tableRow(['HTTP Client', 'Axios', 'API calls + webhook delivery'], true),
          tableRow(['Security', 'Helmet + Rate Limiter', 'Headers & request throttling']),
          tableRow(['Dev Tools', 'Nodemon + ESLint', 'Hot reload & code quality'], true),
        ],
      }),

      // ── 3. PROJECT STRUCTURE ───────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('3. Project Structure'),
      code('ai-support-ticket-classifier/'),
      code('├── backend/'),
      code('│   ├── src/'),
      code('│   │   ├── app.js                  ← Express server entry point'),
      code('│   │   ├── config/'),
      code('│   │   │   ├── database.js          ← PostgreSQL pool'),
      code('│   │   │   ├── migrate.js           ← DB migration script'),
      code('│   │   │   └── seed.js              ← Sample data seeder'),
      code('│   │   ├── controllers/'),
      code('│   │   │   └── ticket.controller.js ← Request handlers'),
      code('│   │   ├── middleware/'),
      code('│   │   │   └── auth.middleware.js   ← Admin Bearer token auth'),
      code('│   │   ├── models/'),
      code('│   │   │   └── ticket.model.js      ← SQL queries (no ORM)'),
      code('│   │   ├── routes/'),
      code('│   │   │   └── ticket.routes.js     ← Route definitions'),
      code('│   │   └── services/'),
      code('│   │       ├── openai.service.js    ← AI classification'),
      code('│   │       └── webhook.service.js   ← Webhook delivery'),
      code('│   ├── .env                         ← Environment variables'),
      code('│   └── package.json'),
      code('├── frontend/'),
      code('│   ├── src/'),
      code('│   │   ├── App.jsx                  ← Router setup'),
      code('│   │   ├── context/AuthContext.jsx  ← Admin auth state'),
      code('│   │   ├── services/api.js          ← Axios API wrappers'),
      code('│   │   ├── components/'),
      code('│   │   │   ├── shared/Badge.jsx     ← Priority/Sentiment/Status badges'),
      code('│   │   │   ├── customer/TicketForm.jsx'),
      code('│   │   │   └── admin/               ← Dashboard components'),
      code('│   │   └── pages/'),
      code('│   │       ├── CustomerPage.jsx     ← Public form page'),
      code('│   │       ├── AdminDashboard.jsx   ← Admin overview'),
      code('│   │       └── TicketDetail.jsx     ← Single ticket view'),
      code('├── database/'),
      code('│   ├── schema.sql                   ← Full schema'),
      code('│   └── schema_tables.sql            ← Tables only (for migrate)'),
      code('└── README.md'),

      // ── 4. FEATURES ────────────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('4. Features & Capabilities'),

      h2('Customer Portal (Public)'),
      bullet('Clean ticket submission form with live validation'),
      bullet('Fields: Name, Email, Subject, Description'),
      bullet('Instant AI classification on submit — no page reload'),
      bullet('Success screen shows ticket number, priority & category assigned'),

      gap(),
      h2('AI Classification (OpenAI)'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Field', 'Values', 'How it\'s determined']),
          tableRow(['Priority', 'critical / high / medium / low', 'Urgency, business impact, data loss']),
          tableRow(['Category', 'billing / technical / account / general / refund / shipping / other', 'Topic of the complaint'], true),
          tableRow(['Sentiment', 'positive / neutral / negative / very_negative', 'Customer tone & language']),
          tableRow(['Confidence', '0.0 – 1.0 score', 'Model\'s certainty in classification'], true),
          tableRow(['Summary', '1–2 sentences', 'AI-generated issue summary']),
          tableRow(['Tags', 'Array of 2–5 keywords', 'e.g. login-issue, refund-request'], true),
          tableRow(['Suggested Response', 'Professional reply template', 'Ready-to-send agent response']),
          tableRow(['Assigned Team', 'billing-team / tech-support / account-management / etc.', 'Auto-routing'], true),
        ],
      }),

      gap(),
      h2('Admin Dashboard (Protected)'),
      bullet('6 KPI stat cards: Total, Open, In Progress, Resolved, Critical, Negative Mood'),
      bullet('Category breakdown pie chart (Recharts)'),
      bullet('Sentiment progress bars with percentages'),
      bullet('Full-text search across subject, name, email, description'),
      bullet('Filters: Status · Priority · Category · Sentiment · Sort'),
      bullet('Paginated ticket table with clickable rows'),
      bullet('Auto-refreshes every 30 seconds'),

      gap(),
      h2('Ticket Detail View'),
      bullet('Full ticket content + AI analysis panel'),
      bullet('Confidence score progress bar'),
      bullet('AI tags + suggested response template'),
      bullet('One-click status updates (Open → In Progress → Resolved → Closed)'),
      bullet('Webhook sent indicator'),
      bullet('Delete ticket (with confirmation)'),

      // ── 5. HOW TO RUN ──────────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('5. How to Run the Project'),

      h2('Prerequisites'),
      bullet('Node.js v18+   →   https://nodejs.org'),
      bullet('PostgreSQL v14+  →  https://www.postgresql.org'),
      bullet('OpenAI API Key  →  https://platform.openai.com/api-keys'),

      gap(),
      h2('Step 1 — Set Up PostgreSQL Database'),
      body('Open a terminal and run:'),
      code('sudo -u postgres psql'),
      code('ALTER USER postgres WITH PASSWORD \'localhost\';'),
      code('CREATE DATABASE ai_support_tickets;'),
      code('\\q'),
      gap(),
      body('Then apply the schema:'),
      code('psql -h 127.0.0.1 -U postgres -d ai_support_tickets -f database/schema_tables.sql'),

      gap(),
      h2('Step 2 — Configure Environment'),
      body('Open backend/.env and verify these values:'),
      code('DB_HOST=127.0.0.1'),
      code('DB_PORT=5432'),
      code('DB_NAME=ai_support_tickets'),
      code('DB_USER=postgres'),
      code('DB_PASSWORD=localhost'),
      code('OPENAI_API_KEY=sk-your-key-here     ← MUST be set'),
      code('ADMIN_TOKEN=admin-secret-token-123  ← used to login to admin panel'),
      code('FRONTEND_URL=http://localhost:5173'),

      gap(),
      h2('Step 3 — Start Backend'),
      body('In Terminal 1:'),
      code('cd backend'),
      code('npm install'),
      code('npm run dev'),
      body('You should see:'),
      code('🚀 Server running on http://localhost:5000'),
      code('✅ PostgreSQL connected'),

      gap(),
      h2('Step 4 — Start Frontend'),
      body('In Terminal 2:'),
      code('cd frontend'),
      code('npm install'),
      code('npm run dev'),
      body('You should see:'),
      code('VITE ready →  http://localhost:5173/'),

      gap(),
      h2('Step 5 — Seed Sample Data (Optional)'),
      code('cd backend'),
      code('node src/config/seed.js'),
      code('# ✅ Seeded 3 sample tickets'),

      gap(),
      h2('URLs'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['URL', 'Description']),
          tableRow(['http://localhost:5173/', 'Customer ticket submission form (public)']),
          tableRow(['http://localhost:5173/admin', 'Admin dashboard — enter token to login'], true),
          tableRow(['http://localhost:5000/health', 'Backend health check']),
          tableRow(['http://localhost:5000/api/tickets', 'REST API (admin Bearer token required)'], true),
        ],
      }),

      // ── 6. API REFERENCE ───────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('6. API Reference'),

      h2('Public Endpoints (no auth required)'),
      h3('POST /api/tickets — Submit a ticket'),
      body('Request body:'),
      code('{'),
      code('  "customer_name":  "John Doe",'),
      code('  "customer_email": "john@example.com",'),
      code('  "subject":        "Cannot login to my account",'),
      code('  "description":    "I have been trying to login for the past hour..."'),
      code('}'),
      body('Response (201):'),
      code('{'),
      code('  "success": true,'),
      code('  "ticket": {'),
      code('    "id": "uuid",  "ticket_number": 1,'),
      code('    "priority": "high",  "category": "account",'),
      code('    "status": "open",  "created_at": "..."'),
      code('  }'),
      code('}'),

      gap(),
      h2('Admin Endpoints (Bearer token required)'),
      body('All requests need header:  Authorization: Bearer admin-secret-token-123'),
      gap(),

      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Method', 'Endpoint', 'Description']),
          tableRow(['GET', '/api/tickets/stats', 'Dashboard KPI statistics']),
          tableRow(['GET', '/api/tickets', 'List tickets with filters + pagination'], true),
          tableRow(['GET', '/api/tickets/:id', 'Get single ticket with full AI data']),
          tableRow(['PATCH', '/api/tickets/:id/status', 'Update ticket status'], true),
          tableRow(['DELETE', '/api/tickets/:id', 'Permanently delete a ticket']),
        ],
      }),
      gap(),
      h3('GET /api/tickets — Query Parameters'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Parameter', 'Values', 'Default']),
          tableRow(['status', 'open | in_progress | resolved | closed', 'all']),
          tableRow(['priority', 'critical | high | medium | low', 'all'], true),
          tableRow(['category', 'billing | technical | account | general | refund | shipping | other', 'all']),
          tableRow(['sentiment', 'positive | neutral | negative | very_negative', 'all'], true),
          tableRow(['search', 'any string', '—']),
          tableRow(['sortBy', 'created_at | priority | ticket_number', 'created_at'], true),
          tableRow(['sortOrder', 'ASC | DESC', 'DESC']),
          tableRow(['page', 'number', '1'], true),
          tableRow(['limit', 'number (max 100)', '20']),
        ],
      }),

      // ── 7. DATABASE SCHEMA ─────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('7. Database Schema'),
      h2('Table: tickets'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Column', 'Type', 'Description']),
          tableRow(['id', 'UUID PRIMARY KEY', 'Auto-generated unique identifier']),
          tableRow(['ticket_number', 'SERIAL', 'Auto-increment human-readable number'], true),
          tableRow(['customer_name', 'VARCHAR(255)', 'Customer\'s full name']),
          tableRow(['customer_email', 'VARCHAR(255)', 'Customer\'s email address'], true),
          tableRow(['subject', 'VARCHAR(500)', 'Brief issue title']),
          tableRow(['description', 'TEXT', 'Full issue description'], true),
          tableRow(['priority', 'ENUM', 'critical | high | medium | low']),
          tableRow(['category', 'ENUM', 'billing | technical | account | general | refund | shipping | other'], true),
          tableRow(['sentiment', 'ENUM', 'positive | neutral | negative | very_negative']),
          tableRow(['confidence_score', 'DECIMAL(4,3)', 'AI confidence 0.000 – 1.000'], true),
          tableRow(['ai_summary', 'TEXT', 'AI-generated 1–2 sentence summary']),
          tableRow(['tags', 'TEXT[]', 'Array of keyword tags'], true),
          tableRow(['suggested_response', 'TEXT', 'AI-generated agent reply template']),
          tableRow(['status', 'ENUM', 'open | in_progress | resolved | closed'], true),
          tableRow(['assigned_team', 'VARCHAR(100)', 'Auto-routed team name']),
          tableRow(['webhook_sent', 'BOOLEAN', 'Whether webhook was delivered'], true),
          tableRow(['created_at', 'TIMESTAMPTZ', 'Ticket creation time']),
          tableRow(['updated_at', 'TIMESTAMPTZ', 'Auto-updated on any change'], true),
          tableRow(['resolved_at', 'TIMESTAMPTZ', 'Set when status → resolved']),
        ],
      }),
      gap(),
      body('Indexes created on: status, priority, category, sentiment, created_at, customer_email'),
      body('Auto-trigger: updated_at is automatically set to NOW() on every UPDATE'),

      // ── 8. AI CLASSIFICATION ───────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('8. AI Classification Logic'),
      body('When a ticket is submitted, the backend sends the subject and description to OpenAI using a structured system prompt. The model returns a JSON object with all classification fields.'),

      gap(),
      h2('Priority Rules'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Priority', 'Triggers']),
          tableRow(['critical', 'System down, data loss, security breach, payment failure, fraud']),
          tableRow(['high', 'Major feature broken, significant revenue impact, no workaround'], true),
          tableRow(['medium', 'Partial issue, workaround exists, moderate impact']),
          tableRow(['low', 'Minor bug, how-to question, feature request, positive feedback'], true),
        ],
      }),

      gap(),
      h2('Fallback Behaviour'),
      body('If OpenAI is unavailable or the API key is invalid, tickets still save with safe defaults:'),
      bullet('priority: medium'),
      bullet('category: general'),
      bullet('sentiment: neutral'),
      bullet('confidence_score: 0'),
      body('This ensures no ticket is ever lost due to an AI failure.'),

      // ── 9. SAMPLE TEST CASES ───────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('9. Sample Test Cases'),
      body('Use these on the customer form to test all classification combinations.'),

      h2('Test 1 — CRITICAL | billing | very_negative'),
      code('Name:    Alex Turner'),
      code('Email:   alex@gmail.com'),
      code('Subject: Unauthorized charges — FRAUD'),
      code('Description: Someone made 3 unauthorized charges of $347 on my account.'),
      code('             I demand immediate freeze and full refund. Filing chargeback today.'),
      bold('Expected: critical | billing | very_negative | billing-team', '991B1B'),

      gap(),
      h2('Test 2 — CRITICAL | technical | very_negative'),
      code('Name:    Sarah Chen'),
      code('Email:   sarah@techstartup.io'),
      code('Subject: URGENT: Production API down — losing $2000/hour'),
      code('Description: Your API returns 503 for 2 hours. 10,000 users affected.'),
      code('             This is a critical business emergency.'),
      bold('Expected: critical | technical | very_negative | tech-support', '991B1B'),

      gap(),
      h2('Test 3 — HIGH | account | negative'),
      code('Name:    James Wilson'),
      code('Email:   james@company.com'),
      code('Subject: Cannot login — 2FA broken since your update'),
      code('Description: Two-factor auth codes never arrive. Tried 10+ times.'),
      code('             Need access for an important client meeting tomorrow.'),
      bold('Expected: high | account | negative | account-management', 'C2410C'),

      gap(),
      h2('Test 4 — LOW | general | positive'),
      code('Name:    Lisa Anderson'),
      code('Email:   lisa@design.co'),
      code('Subject: Feature request: Dark mode for the dashboard'),
      code('Description: Love using your platform! It has improved our team productivity.'),
      code('             A dark mode option would be perfect for late-night work.'),
      bold('Expected: low | general | positive | general-support', '166534'),

      // ── 10. ADMIN DASHBOARD GUIDE ──────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('10. Admin Dashboard Guide'),

      h2('Login'),
      bullet('Go to http://localhost:5173/admin'),
      bullet('Enter token: admin-secret-token-123  (from backend/.env ADMIN_TOKEN)'),
      bullet('Token is stored in localStorage — stays logged in across refreshes'),

      gap(),
      h2('Stats Cards (Top Row)'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Card', 'Shows']),
          tableRow(['Total Tickets', 'All tickets ever submitted']),
          tableRow(['Open', 'Tickets awaiting action'], true),
          tableRow(['In Progress', 'Tickets being worked on']),
          tableRow(['Resolved', 'Completed tickets'], true),
          tableRow(['Critical', 'Needs immediate attention']),
          tableRow(['Negative Mood', 'negative + very_negative combined count'], true),
        ],
      }),

      gap(),
      h2('Filters'),
      bullet('Status filter — narrow to open / in_progress / resolved / closed'),
      bullet('Priority filter — show only critical or high tickets'),
      bullet('Category filter — e.g. see only billing complaints'),
      bullet('Sentiment filter — see all frustrated customers at once'),
      bullet('Search box — full-text search across subject, name, email, description'),
      bullet('Sort — by newest, priority (critical first), or ticket number'),
      bullet('Clear Filters button — resets all filters at once'),

      gap(),
      h2('Ticket Table'),
      bullet('Click any row → opens full ticket detail page'),
      bullet('Colour-coded priority badges: Red=Critical, Orange=High, Yellow=Medium, Green=Low'),
      bullet('Sentiment emoji tags: 😊 😐 😤 😡'),
      bullet('Pagination — 20 tickets per page, navigate with Prev/Next'),

      gap(),
      h2('Ticket Detail Page'),
      bullet('Full description + AI analysis panel side by side'),
      bullet('Confidence score bar: green (80%+), yellow (60–79%), red (<60%)'),
      bullet('Tags shown as #hashtag chips'),
      bullet('Suggested Response — copy and send to customer'),
      bullet('Status buttons — click to move ticket through workflow'),
      bullet('Delete button — with confirmation dialog'),

      // ── 11. WEBHOOK ────────────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('11. Webhook Configuration'),
      body('Webhooks allow new tickets to be automatically forwarded to external systems like Slack, Zapier, or n8n immediately after AI classification.'),

      gap(),
      h2('Setup'),
      body('Add to backend/.env:'),
      code('WEBHOOK_URL=https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK'),
      code('WEBHOOK_SECRET=your-secret-for-verification'),

      gap(),
      h2('Payload Sent'),
      code('{'),
      code('  "event": "ticket.created",'),
      code('  "timestamp": "2026-06-28T10:00:00Z",'),
      code('  "ticket": {'),
      code('    "id": "uuid",  "ticket_number": 42,'),
      code('    "customer_name": "John Doe",'),
      code('    "customer_email": "john@example.com",'),
      code('    "subject": "...",'),
      code('    "priority": "critical",'),
      code('    "category": "billing",'),
      code('    "sentiment": "very_negative",'),
      code('    "assigned_team": "billing-team",'),
      code('    "ai_summary": "...",'),
      code('    "tags": ["billing-issue", "refund"]'),
      code('  }'),
      code('}'),
      body('Header sent with request:  X-Webhook-Secret: your-secret'),

      // ── 12. TROUBLESHOOTING ────────────────────────────────────────────────
      new Paragraph({ children: [new PageBreak()] }),
      h1('12. Troubleshooting'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          tableHeader(['Error', 'Cause', 'Fix']),
          tableRow(['Cannot connect to PostgreSQL', 'DB not running or wrong password', 'Run: sudo service postgresql start — check DB_PASSWORD in .env']),
          tableRow(['Peer authentication failed', 'psql using socket auth', 'Use DB_HOST=127.0.0.1 (TCP) instead of localhost'], true),
          tableRow(['OpenAI API error', 'Invalid or expired API key', 'Check OPENAI_API_KEY in .env — tickets still save with defaults']),
          tableRow(['401 on admin panel', 'Wrong token entered', 'Token must exactly match ADMIN_TOKEN in backend/.env'], true),
          tableRow(['CORS error in browser', 'FRONTEND_URL mismatch', 'Set FRONTEND_URL=http://localhost:5173 in backend/.env']),
          tableRow(['429 Too Many Requests', 'Rate limit hit', 'Limit: 10 tickets per IP per 15 min — wait or restart backend'], true),
          tableRow(['Port already in use', 'Server already running', 'Kill old process: kill $(lsof -t -i:5000)']),
        ],
      }),

      gap(),
      hr(),
      new Paragraph({
        children: [new TextRun({ text: 'Generated automatically  |  AI Support Ticket Classifier v1.0  |  June 2026', size: 18, color: '9CA3AF' })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 200 },
      }),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('AI-Support-Ticket-Classifier-Documentation.docx', buffer);
  console.log('✅ Word document created: docs/AI-Support-Ticket-Classifier-Documentation.docx');
});
