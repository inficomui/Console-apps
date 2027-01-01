
const express = require("express");
const router = express.Router();

const {
  login,
  getMe,
  createStaff,
} = require("../controllers/authController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/staff", protect, adminOnly, createStaff);

module.exports = router;
