# AnimeLog - Full Stack Setup

## Folder Structure
```
animelog/
├── server/        → Node.js + Express + MongoDB
└── client/        → React (Vite)
```

## Setup Steps

### 1. MongoDB Atlas
- Go to https://mongodb.com/atlas → Create free cluster
- Create a database user (username + password)
- Whitelist your IP (or allow all: 0.0.0.0/0)
- Copy your connection string into server/.env

### 2. Backend
```bash
cd server
npm install
npm run dev         # runs on http://localhost:5000
```

### 3. Frontend
```bash
cd client
npm install
npm run dev         # runs on http://localhost:5173
```

### 4. Media Files
Copy your media folder into:  client/public/media/

Your style.css goes into:     client/public/style.css

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/posts | Get all posts |
| GET | /api/posts?category=Anime | Filter by category |
| POST | /api/posts | Create post (JWT required) |
| PUT | /api/posts/:id | Update post (JWT required) |
| DELETE | /api/posts/:id | Delete post (JWT required) |
| PATCH | /api/posts/:id/like | Like a post |
