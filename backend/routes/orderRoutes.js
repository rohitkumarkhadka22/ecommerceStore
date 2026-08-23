const express = require("express");

const router = express.Router();

const {
  createOrder,
  getMyOrders,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// ==========================================
// USER - CREATE ORDER
// POST /api/orders
// ==========================================

router.post("/", authMiddleware, createOrder);

// ==========================================
// USER - GET MY ORDERS
// GET /api/orders/my-orders
// ==========================================

router.get("/my-orders", authMiddleware, getMyOrders);

// ==========================================
// USER - CANCEL ORDER
// PUT /api/orders/:id/cancel
// ==========================================

router.put("/:id/cancel", authMiddleware, cancelOrder);

// ==========================================
// ADMIN - GET ALL ORDERS
// GET /api/orders/admin
// ==========================================

router.get("/admin", authMiddleware, adminMiddleware, getAllOrders);

// ==========================================
// ADMIN - UPDATE ORDER STATUS
// PUT /api/orders/admin/:id/status
// ==========================================

router.put(
  "/admin/:id/status",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus,
);

module.exports = router;
