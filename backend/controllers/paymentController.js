const axios = require("axios");
const crypto = require("crypto");
const Order = require("../models/Order");

// ==========================================
// ESEWA INITIATE
// ==========================================

const initiateEsewaPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        message: "Order ID is required",
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.paymentMethod !== "eSewa") {
      return res.status(400).json({
        message: "This order is not an eSewa order",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({
        message: "Order is already paid",
      });
    }

    if (!process.env.ESEWA_SECRET_KEY) {
      return res.status(500).json({
        message: "eSewa secret key is not configured",
      });
    }

    const transactionUuid = `${order._id}-${Date.now()}`;

    const amount = Number(order.total);

    const taxAmount = 0;

    const totalAmount = amount + taxAmount;

    const productCode = process.env.ESEWA_PRODUCT_CODE || "EPAYTEST";

    const secretKey = process.env.ESEWA_SECRET_KEY;

    const signedFieldNames = "total_amount,transaction_uuid,product_code";

    const message = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;

    const signature = crypto
      .createHmac("sha256", secretKey)
      .update(message)
      .digest("base64");

    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000";

    order.paymentReference = transactionUuid;

    await order.save();

    return res.status(200).json({
      message: "eSewa payment initiated",

      paymentUrl: "https://rc-epay.esewa.com.np/api/epay/main/v2/form",

      paymentData: {
        amount: amount.toString(),

        tax_amount: taxAmount.toString(),

        total_amount: totalAmount.toString(),

        transaction_uuid: transactionUuid,

        product_code: productCode,

        product_service_charge: "0",

        product_delivery_charge: "0",

        success_url: `${backendUrl}/api/payments/esewa/success`,

        failure_url: `${backendUrl}/api/payments/esewa/failure`,

        signed_field_names: signedFieldNames,

        signature,
      },

      order,
    });
  } catch (error) {
    console.error("========== ESEWA INITIATE ERROR ==========");

    console.error(error.response?.data || error.message);

    return res.status(500).json({
      message: "Failed to initiate eSewa payment",
      error: error.response?.data || error.message,
    });
  }
};

// ==========================================
// ESEWA SUCCESS
// ==========================================

const esewaSuccess = async (req, res) => {
  try {
    const { data } = req.query;

    if (!data) {
      return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
    }

    const decodedData = JSON.parse(
      Buffer.from(data, "base64").toString("utf8"),
    );

    console.log("========== ESEWA SUCCESS ==========");
    console.log(decodedData);

    const order = await Order.findOne({
      paymentReference: decodedData.transaction_uuid,
    });

    if (!order) {
      return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
    }

    // ==========================================
    // VERIFY PAYMENT WITH ESEWA
    // ==========================================

    const verifyResponse = await axios.get(
      "https://rc-epay.esewa.com.np/api/epay/transaction/status/",
      {
        params: {
          product_code: process.env.ESEWA_PRODUCT_CODE || "EPAYTEST",

          total_amount: order.total,

          transaction_uuid: decodedData.transaction_uuid,
        },
      },
    );

    console.log("ESEWA VERIFY:", verifyResponse.data);

    // ==========================================
    // PAYMENT SUCCESS
    // ==========================================

    if (verifyResponse.data?.status === "COMPLETE") {
      order.paymentStatus = "paid";

      order.paymentTransactionId = decodedData.transaction_code || "";

      order.paymentReference = decodedData.transaction_uuid;

      order.status = "confirmed";

      await order.save();

      return res.redirect(
        `${process.env.FRONTEND_URL}/payment-success?orderId=${order._id}`,
      );
    }

    // ==========================================
    // PAYMENT FAILED
    // ==========================================

    order.paymentStatus = "failed";

    await order.save();

    return res.redirect(
      `${process.env.FRONTEND_URL}/payment-failed?orderId=${order._id}`,
    );
  } catch (error) {
    console.error("========== ESEWA SUCCESS ERROR ==========");

    console.error(error.response?.data || error.message);

    return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
  }
};

// ==========================================
// ESEWA FAILURE
// ==========================================

const esewaFailure = async (req, res) => {
  console.log("ESEWA PAYMENT FAILED");

  return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
};

module.exports = {
  initiateEsewaPayment,
  esewaSuccess,
  esewaFailure,
};
