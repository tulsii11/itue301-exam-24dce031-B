# MedCare Plus — Hospital Appointment System

A basic hospital appointment system built for ITUE301 (Set A) using React, Express, and MongoDB with Mongoose. Patients, doctors, and appointments are managed through a REST API and a React frontend.

## Tech Stack
- Frontend: React (Vite) + React Router
- Backend: Express.js
- Database: MongoDB with Mongoose

## Project Structure
frontend/   -> React app (components, pages, routing)
backend/    -> Express server, REST API, Mongoose models

## Frontend Setup & Run
cd frontend
npm install
npm run dev

Runs on http://localhost:5173 by default.

## Backend Setup & Run
cd backend
npm install
npm start

Runs on http://localhost:5000 by default.

## MongoDB Setup
1. Make sure MongoDB is running locally (mongosh should connect), or use a MongoDB Atlas cluster.
2. Inside backend/, create a .env file (see .env.example at the project root for the required keys).
3. Set MONGO_URI to your local or Atlas connection string.
4. Run node seed.js inside backend/ to insert sample doctor and patient records.
5. Run node seedInvalid.js to see schema validation reject invalid data.

## Required Environment Variables
- MONGO_URI: MongoDB connection string, e.g. mongodb://127.0.0.1:27017/hospitalDB
- PORT: Port the backend server runs on, e.g. 5000

## API Endpoints
- GET /api/v1/appointments - Get all appointments
- POST /api/v1/appointments - Create a new appointment
- GET /api/v1/doctors - Get all doctors

## Notes
- .env is excluded from version control; use .env.example as a reference for required variables.
- A custom request logger and a global error handler middleware are applied on the backend.
