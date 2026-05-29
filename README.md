# Camron Withrow — Portfolio

Personal portfolio site for a Data Scientist & AI practitioner. Built as a monorepo with a React frontend and a FastAPI backend.

## Features

- **Home** — hero, tag summary, about section, featured projects
- **Projects** — card grid driven by a static data file
- **Publications** — paper list with abstracts and links
- **Resume** — embedded PDF viewer with download
- **Contact** — form backed by FastAPI; stores submissions in SQLite and optionally sends email via SMTP
- **Analytics** — lightweight self-hosted page-view tracking (no third-party trackers)

---

## Tech Stack

| Layer | Tool | Version |
|-------|------|---------|
| Frontend framework | React | 19 |
| Build tool | Vite | 8 |
| Routing | React Router | 7 |
| Styling | Tailwind CSS | 4 |
| Component primitives | shadcn/ui | latest |
| Icons | Lucide React | latest |
| Backend framework | FastAPI | latest |
| ORM | SQLAlchemy | 2.x |
| Database | SQLite | — |
| Validation | Pydantic | v2 |
| Email | aiosmtplib | latest |
| Python runtime | Python | 3.13 |
| Python deps | Poetry | 2.x |
| JS deps | npm | — |

---

## Project Structure

```
my-portfolio/
├── frontend/
│   ├── public/
│   │   └── resume.pdf          # Replace to update resume
│   ├── src/
│   │   ├── components/         # Navbar, Footer, ProjectCard
│   │   ├── pages/              # One file per route
│   │   ├── data/               # Edit here to add projects/publications
│   │   │   ├── projects.js
│   │   │   └── publications.js
│   │   ├── App.jsx             # Router + analytics hook
│   │   └── index.css           # Tailwind v4 + shadcn theme
│   ├── .env                    # VITE_API_URL (not committed)
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── main.py             # FastAPI app, CORS, router registration
│   │   ├── database.py         # SQLAlchemy engine + session
│   │   ├── models.py           # ContactSubmission, PageView
│   │   ├── schemas.py          # Pydantic request/response schemas
│   │   └── routers/
│   │       ├── contact.py      # POST /contact
│   │       └── analytics.py    # POST /analytics/pageview, GET /analytics/summary
│   ├── .env                    # Secrets (not committed)
│   ├── .env.example            # Template — copy to .env and fill in
│   └── pyproject.toml
│
├── .gitignore
├── .gitattributes
└── README.md
```

---

## Local Development

### Prerequisites

- Node.js 20+
- Python 3.13+
- Poetry (`pip install poetry`)

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### Backend

```bash
cd backend
poetry install
poetry run uvicorn app.main:app --reload
# → http://localhost:8000
# → Swagger UI at http://localhost:8000/docs
```

### Environment variables

**`frontend/.env`**
```
VITE_API_URL=http://localhost:8000
```

**`backend/.env`** (copy from `.env.example`)
```
DATABASE_URL=sqlite:///./portfolio.db
EMAIL_TO=you@example.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=you@gmail.com
SMTP_PASSWORD=your-app-password
SECRET_KEY=changeme-in-production
FRONTEND_ORIGIN=https://yourdomain.com
```

---

## Adding Content

### Projects

Edit `frontend/src/data/projects.js`:

```js
{
  id: "proj-1",
  title: "Project Title",
  description: "Short description for the card.",
  tags: ["Python", "GeoPandas", "Clustering"],
  githubUrl: "https://github.com/CamronWithrow/repo",
  demoUrl: null,
  paperUrl: null,
  featured: true,       // shows on home page
  date: "2024-03",
}
```

### Publications

Edit `frontend/src/data/publications.js`:

```js
{
  id: "pub-1",
  title: "Paper Title",
  authors: ["Camron Withrow", "Coauthor Name"],
  venue: "Journal or Conference",
  year: 2024,
  abstract: "One or two sentence summary.",
  pdfUrl: null,         // or "/papers/paper.pdf" or external URL
  codeUrl: null,
  tags: ["Geographic Data Science", "SDoH"],
}
```

### Resume

Drop a new `resume.pdf` into `frontend/public/`. No code change needed.

---

## Deployment

| Layer | Platform | Notes |
|-------|----------|-------|
| Frontend | Vercel | Build command: `npm run build`. Output dir: `dist`. Set `VITE_API_URL` in dashboard. |
| Backend | Render / Railway | Start command: `poetry run uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set env vars in dashboard. |

---

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/contact` | Submit contact form |
| `POST` | `/analytics/pageview` | Record a page view |
| `GET` | `/analytics/summary` | Aggregated view counts |
| `GET` | `/health` | Health check |
