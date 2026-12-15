const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

const createAppointment = async (req, res) => {
  try {
    const { doctor, date, timeSlot } = req.body;

    if (!doctor || !date || !timeSlot) {
      return res.status(400).json({ message: "Doctor, date, and time slot are required" });
    }

    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Prevent double booking unless the previous slot was cancelled or rejected
    const existingBooking = await Appointment.findOne({
      doctor,
      date,
      timeSlot,
      status: { $in: ["pending", "approved"] },
    });

    if (existingBooking) {
      return res.status(400).json({ message: "This time slot is already booked for the selected doctor" });
    }

    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor,
      date,
      timeSlot,
      status: "pending",
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Failed to book appointment" });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate("doctor", "name specialization fees")
      .sort({ createdAt: -1 });

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.patient.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only cancel your own appointments" });
    }

    if (appointment.status !== "pending") {
      return res.status(400).json({ message: "Only pending appointments can be cancelled" });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Failed to cancel appointment" });
  }
};

module.exports = { createAppointment, getMyAppointments, cancelAppointment };
