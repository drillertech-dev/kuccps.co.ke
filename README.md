# Student Placement Portal - Fullstack (Demo)

This repo contains a KUCCPS-inspired student placement portal - frontend (vanilla HTML/CSS/JS) and backend (Node.js + Express + SQLite).

## Quick start (local)

1. Backend
```bash
cd backend
cp .env.example .env
# Edit .env to set JWT_SECRET if you like
npm install
npm run migrate
npm run seed
npm start
```

2. Open the frontend
Open `http://localhost:5000/index.html` in your browser.

Demo credentials (seed):
- index: `12345678`
- password: `password123`

## Docker (backend)
From `backend/docker`:
```bash
docker-compose up --build
```

## Notes
- Do NOT commit `backend/data` or `.env` to your public repo.
- For production: use secure secrets, HTTPS, and a managed DB.
