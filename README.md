# 🏥 CareFlow Hospital Management System

A hospital administration **prototype**: a React dashboard, a small Express API and a PostgreSQL schema.

**[▶ Live demo](https://harsh0675.github.io/Hospital-Management-System/)**

## What works today

| Part | Current state |
|---|---|
| Dashboard | Overview cards, today's appointments and department occupancy, using sample data |
| Patients, Appointments, Doctors | Tables with sample data |
| Pharmacy, Laboratory, Rooms & Beds, Billing, Medical Records | Placeholder screens |
| Buttons such as "+ Add" | Not wired up yet |
| Express API | Health check, demo login, and list and create routes that keep data in memory |
| Database | Schema for patients, appointments and invoices; not yet connected to the API |

The frontend does not call the API yet, and the dashboard opens without a login.

## Roadmap

- Connect the API to PostgreSQL
- Load the frontend's data from the API
- Add real authentication with hashed passwords and tokens
- Build the placeholder modules

## Technology

- **Frontend:** React 18, Vite 6, Lucide React
- **Backend:** Node.js, Express, CORS, dotenv
- **Database:** PostgreSQL (schema only)

## Run locally

```bash
git clone https://github.com/Harsh0675/Hospital-Management-System.git
cd Hospital-Management-System
npm install
npm run install:all
npm run dev
```

| Service | Address |
|---|---|
| Frontend | http://localhost:5173 |
| API | http://localhost:5000 |

No database is needed to run it.

## Demo API login

`POST /api/auth/login` accepts this hardcoded demo account and returns a placeholder token:

```text
Email:    admin@careflow.local
Password: admin123
```

## Security and privacy

This is a learning project, **not a medical-record system**. Its API routes are unprotected. Use made-up data only, and never enter real patient information.

## Structure

```text
client/              React + Vite frontend
server/src/          Express API
server/schema.sql    PostgreSQL schema
.github/workflows/   Build checks and Pages deployment
```

## Author

**Harsh Nagar** ([GitHub](https://github.com/Harsh0675))
