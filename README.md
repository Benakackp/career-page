Career Portal - Minimal Fullstack Project
-----------------------------------------

What is included:
- backend/ : Node.js + Express API with MongoDB models (Admin, Job, Application)
- frontend/: Static HTML + JS pages (jobs list, apply form, admin dashboard)

Quick start (backend):
1. Ensure MongoDB is running locally (or set MONGO_URI environment variable).
2. cd backend
3. npm install
4. npm run dev   (or npm start)

Notes:
- Admin creation (one-time): POST /api/admin/create with JSON { "email": "...", "password": "..." }
  Example using curl:
    curl -X POST http://localhost:5000/api/admin/create -H "Content-Type: application/json" -d '{"email":"admin@x.com","password":"pass"}'
- Admin login: POST /api/admin/login -> returns token. Use token as "Authorization: Bearer <token>" for admin routes.
- Candidate apply: POST /api/apply/apply (form-data, field 'resume' allowed)
- Jobs list: GET /api/jobs
- Get applicants for job: GET /api/apply/:jobId

Frontend:
- Open frontend/index.html in a browser (or host it on any static server).
- It calls backend at http://localhost:5000 — update endpoints if needed.

Security:
- Passwords are stored in plain text for demo only. Hash them (bcrypt) in production.
- SECRET_KEY is 'SECRET_KEY' by default; set SECRET_KEY env var in production.

