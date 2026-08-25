const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  initiateEsewaPayment,
  esewaSuccess,
  esewaFailure,
} = require("../controllers/paymentController");

// ==========================================
// ESEWA
// ==========================================

router.post("/esewa/initiate", authMiddleware, initiateEsewaPayment);

router.get("/esewa/success", esewaSuccess);

router.get("/esewa/failure", esewaFailure);

module.exports = router;
