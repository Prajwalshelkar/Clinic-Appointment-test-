const Doctor = require("../models/Doctor");

const getDoctors = async (req, res) => {
  try {
    const { specialization } = req.query;
    let filter = {};

    if (specialization && specialization.trim() !== "") {
      // Case-insensitive partial match for specialization search
      filter.specialization = { $regex: specialization.trim(), $options: "i" };
    }

    const doctors = await Doctor.find(filter).sort({ name: 1 });
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
};

const addDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, fees, availableDays } = req.body;

    if (!name || !specialization || experience === undefined || fees === undefined || !availableDays) {
      return res.status(400).json({ message: "All doctor fields are required" });
    }

    const doctor = await Doctor.create({
      name,
      specialization,
      experience: Number(experience),
      fees: Number(fees),
      availableDays,
    });

    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Failed to add doctor" });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, fees, availableDays } = req.body;

    if (!name || !specialization || experience === undefined || fees === undefined || !availableDays) {
      return res.status(400).json({ message: "All doctor fields are required" });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      {
        name,
        specialization,
        experience: Number(experience),
        fees: Number(fees),
        availableDays,
      },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Failed to update doctor" });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete doctor" });
  }
};

module.exports = { getDoctors, addDoctor, updateDoctor, deleteDoctor };
