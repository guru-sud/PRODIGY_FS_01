# Full-Stack Secure User Authentication

This project contains a full-stack authentication app with a Node.js/Express backend and a React frontend.

## Project Structure

- `backend/` - Express API for registration, login, JWT auth, and protected routes.
- `frontend/` - React UI for sign-up, login, and profile access.

## Requirements

- Node.js and npm installed

## Setup and Run

### Backend

```powershell
cd c:\PRODIGY_FS_01\backend
npm install
cp .env.example .env
npm run dev
```

The backend runs on `http://localhost:4000`.

### Frontend

```powershell
cd c:\PRODIGY_FS_01\frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000`.

## Features

- User registration with password hashing
- Login that returns a JWT
- Protected profile route
- Admin-only protected route
- Simple React UI with token storage in `localStorage`

## Notes

- The backend uses an in-memory user store for demonstration.
- For production, replace the in-memory store with a database.
- Set `JWT_SECRET` in `backend/.env` to a secure secret.
