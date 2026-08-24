const express = require("express");

const router = express.Router();

const {
  createContactMessage,
  getContactMessages,
  markContactMessageRead,
} = require("../controllers/contactController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// ==========================================
// CUSTOMER
// POST /api/contact
// ==========================================

router.post("/", createContactMessage);

// ==========================================
// ADMIN - GET ALL MESSAGES
// GET /api/contact/admin
// ==========================================

router.get("/admin", authMiddleware, adminMiddleware, getContactMessages);

// ==========================================
// ADMIN - MARK AS READ
// PUT /api/contact/admin/:id/read
// ==========================================

router.put(
  "/admin/:id/read",
  authMiddleware,
  adminMiddleware,
  markContactMessageRead,
);

module.exports = router;
