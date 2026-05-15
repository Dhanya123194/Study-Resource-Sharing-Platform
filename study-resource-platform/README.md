# Study Resource Sharing Platform

A MERN stack web app where students can upload, share, and download study materials (PDFs, notes, links), filter by subject, and admins can moderate uploads.

## Tech
- **Frontend:** React 18, React Router, Axios, Bootstrap 5
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, Multer (file uploads)

## Prerequisites
- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or set `MONGO_URI`)

## Setup

### 1. Backend
```bash
cd server
npm install
# create .env (or copy .env.example) with:
#   MONGO_URI=mongodb://127.0.0.1:27017/study_resources
#   JWT_SECRET=supersecretkey
#   PORT=5000
npm start
```
Server runs on http://localhost:5000

### 2. Frontend
Open a **new terminal**:
```bash
cd client
npm install
npm start
```
Client runs on http://localhost:3000

### 3. Create an admin
Sign up normally, then in the Mongo shell:
```js
use study_resources
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```
Log out and log back in to get an admin token.

## Features
- Signup / Login (JWT)
- Upload PDF, note text, or external link with title/subject/description
- Browse all resources, search by keyword, filter by subject
- Download / open resources
- Admin panel to delete inappropriate uploads

## Common Issues
- **CORS / proxy:** the client `package.json` already has `"proxy": "http://localhost:5000"`.
- **`react-scripts not recognized`:** delete `node_modules` and run `npm install` again inside `client/`.
- **Mongo connection refused:** make sure `mongod` is running.
