const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const {
  getAllAppointments,
  updateAppointmentStatus,
  getAllUsers,
  getStats,
} = require("../controllers/adminController");

router.get("/appointments", authMiddleware, adminMiddleware, getAllAppointments);
router.put("/appointments/:id/status", authMiddleware, adminMiddleware, updateAppointmentStatus);
router.get("/users", authMiddleware, adminMiddleware, getAllUsers);
router.get("/stats", authMiddleware, adminMiddleware, getStats);

module.exports = router;
