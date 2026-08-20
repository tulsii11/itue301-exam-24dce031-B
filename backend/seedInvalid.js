require("dotenv").config();
const connectDB = require("./db");
const Patient = require("./models/Patient");

async function seedInvalid() {
  await connectDB();
  try {
    // Invalid: bloodGroup not in enum list
    await Patient.create({
      name: "Test Invalid",
      email: "invalid@example.com",
      bloodGroup: "Z+", // not allowed
      age: 30,
    });
  } catch (err) {
    console.log("Validation failed as expected:", err.message);
  }
  process.exit(0);
}

seedInvalid();