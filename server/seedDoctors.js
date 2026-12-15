const mongoose = require("mongoose");
require("dotenv").config();
const Doctor = require("./models/Doctor");

const sampleDoctors = [
  {
    name: "Dr. Ananya Sharma",
    specialization: "Cardiologist",
    experience: 8,
    fees: 600,
    availableDays: ["Monday", "Wednesday", "Friday"],
  },
  {
    name: "Dr. Rahul Verma",
    specialization: "Dermatologist",
    experience: 5,
    fees: 450,
    availableDays: ["Tuesday", "Thursday", "Saturday"],
  },
  {
    name: "Dr. Priya Nair",
    specialization: "Pediatrician",
    experience: 10,
    fees: 500,
    availableDays: ["Monday", "Tuesday", "Thursday", "Saturday"],
  },
  {
    name: "Dr. Vikram Patel",
    specialization: "General Physician",
    experience: 6,
    fees: 350,
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingCount = await Doctor.countDocuments();
    if (existingCount > 0) {
      console.log("Doctors already exist in database. Skipping seed.");
      process.exit(0);
    }

    await Doctor.insertMany(sampleDoctors);
    console.log("Sample doctors added successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding doctors:", error.message);
    process.exit(1);
  }
};

seedDoctors();
