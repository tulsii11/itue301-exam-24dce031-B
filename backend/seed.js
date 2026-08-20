require("dotenv").config();
const connectDB = require("./db");
const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");

async function seed() {
  await connectDB();

  const doctor = await Doctor.create({
    name: "Dr. Mehta",
    email: "mehta@medcareplus.com",
    specialisation: "Cardiology",
  });
  console.log("Doctor created:", doctor);

  const patient = await Patient.create({
    name: "Riya Shah",
    email: "riya@example.com",
    phone: "9876543210",
    bloodGroup: "B+",
    age: 24,
  });
  console.log("Patient created:", patient);

  process.exit(0);
}

seed();