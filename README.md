# Secure Password Storage System (MEAN Stack)

## Project Structure
```
password-manager/
├── backend/          # Node.js + Express API
└── frontend/         # Angular application
```

## Setup Instructions

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

## Features
- User registration and login with JWT
- Secure password storage (bcrypt for auth, AES-256 for stored passwords)
- CRUD operations for password entries
- Protected API routes
- Simple, clean UI

## Default Configuration
- Backend: http://localhost:3000
- Frontend: http://localhost:4200
- MongoDB: mongodb://localhost:27017/password-manager
