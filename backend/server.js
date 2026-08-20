const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
connectDB();

const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// In-memory data (Task 3 — MongoDB comes in Task 5)
let doctors = [
  { id: 1, name: "Dr. Mehta", specialisation: "Cardiology", available: true },
  { id: 2, name: "Dr. Rao", specialisation: "Dermatology", available: false },
  { id: 3, name: "Dr. Iyer", specialisation: "Orthopedics", available: true },
];

let appointments = [];

// GET all appointments
app.get("/api/v1/appointments", (req, res) => {
  res.status(200).json(appointments);
});

// POST new appointment
app.post("/api/v1/appointments", (req, res, next) => {
  try {
    const { patientId, doctorId, date, timeSlot, status, reason } = req.body;
    if (!patientId || !doctorId || !date || !timeSlot) {
      const err = new Error("Missing required appointment fields");
      err.status = 400;
      throw err;
    }
    const newAppointment = {
      id: appointments.length + 1,
      patientId,
      doctorId,
      date,
      timeSlot,
      status: status || "pending",
      reason,
    };
    appointments.push(newAppointment);
    res.status(201).json(newAppointment);
  } catch (err) {
    next(err);
  }
});

// GET all doctors
app.get("/api/v1/doctors", (req, res) => {
  res.status(200).json(doctors);
});

// Global error handler — must be LAST
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));