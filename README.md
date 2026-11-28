# FitZone – Full-Stack Gym Management System

Premium black-and-red gym website built with React + Vite, Node.js, Express, MongoDB/Mongoose, JWT and bcryptjs.

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- npm

## Setup (Windows CMD)

### 1. Backend
```cmd
cd FitZone\backend
copy .env.example .env
npm install
```
Open `backend\.env` and set a long random `JWT_SECRET`. Keep the default local MongoDB URL if MongoDB is running locally.

Seed the demo admin and sample trainers/plans:
```cmd
npm run seed
```
Start the API:
```cmd
npm run dev
```
API runs at `http://localhost:5000`.

**Seeded admin login**
- Email: `admin@fitzone.local`
- Password: `Admin@12345`

Change this password after first login. The seed script reads `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` from `.env`; set your own values before running it.

### 2. Frontend (open a second CMD window)
```cmd
cd FitZone\frontend
npm install
npm run dev
```
Open the Vite URL shown (normally `http://localhost:5173`).

## Contact details
The public contact section is configured with:
- Email: waseemanwarkhoso222@gmail.com
- Phone: +92 340 3838594
- Address: Fitness Street Near Ali Plus , Hyderabad, Pakistan

Edit `frontend/src/config.js` to change the displayed details.

## Features
- Responsive public pages: Home, About, Programs, Trainers, Membership, Contact
- Registration/login, hashed passwords, JWT auth and role-protected admin APIs
- User dashboard, profile editing, membership request/history
- Admin dashboard, user/trainer/plan/booking/contact management
- MongoDB persistence, validation, error handling and sample seed data
- Contact form stores messages in MongoDB
- Payment records are explicitly manual/unpaid by default; no fake payment gateway processing

## Notes
- This is a functional development-ready starter, not a substitute for production security review.
- Before deployment: use HTTPS, strong secrets, secure cookie/token strategy, rate limiting, backups, image storage, email verification/password reset, audit logs and a real payment provider if needed.
- Admin access is protected by role middleware on the server, not only by hiding frontend links.
