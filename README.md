# TaskFlow — Full-Stack Task Manager (MERN)

A task management app built with **MongoDB, Express, React and Node.js**. Users sign up, log in, and manage their own tasks with status, priority, due dates, search and filters.

## Features
- Sign up / log in with **JWT authentication** and **bcrypt** password hashing
- Protected API routes (Express middleware) and protected React routes
- Create, update, delete tasks (REST API, full CRUD)
- Status: To Do / In Progress / Done · Priority: Low / Medium / High · Due dates
- Search by title and filter by status and priority
- Responsive UI with reusable React components, React Router and Context API

## Tech stack
React 18 (Vite), React Router, Axios, Context API · Node.js, Express · MongoDB, Mongoose · JWT, bcryptjs

## Run locally
You need Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).

```bash
# 1. Backend
cd server
cp .env.example .env      # then set MONGO_URI and JWT_SECRET
npm install
npm run dev               # http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create account, returns JWT |
| POST | /api/auth/login | Log in, returns JWT |
| GET | /api/tasks?status=&priority=&search= | List the user's tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Project structure
```
server/  index.js · models/ (User, Task) · routes/ (auth, tasks) · middleware/auth.js
client/  src/ App.jsx · api.js · context/AuthContext.jsx · pages/ · components/
```
