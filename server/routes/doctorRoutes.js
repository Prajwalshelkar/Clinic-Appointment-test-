const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");

router.get("/", getDoctors);
router.post("/", authMiddleware, adminMiddleware, addDoctor);
router.put("/:id", authMiddleware, adminMiddleware, updateDoctor);
router.delete("/:id", authMiddleware, adminMiddleware, deleteDoctor);

module.exports = router;
