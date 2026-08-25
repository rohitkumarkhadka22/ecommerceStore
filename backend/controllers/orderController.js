const Order = require("../models/Order");

// ==========================================
// CREATE ORDER
// ==========================================

const createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      subtotal,
      shipping,
      insurance,
      vat,
      total,
      paymentMethod,
    } = req.body;

    if (!req.user?.id) {
      return res.status(401).json({
        message: "User authentication failed",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    const allowedPaymentMethods = ["Cash on Delivery", "Khalti", "eSewa"];

    const selectedPaymentMethod = paymentMethod || "Cash on Delivery";

    if (!allowedPaymentMethods.includes(selectedPaymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method",
      });
    }

    for (const item of items) {
      if (!item.product) {
        return res.status(400).json({
          message: `Product ID missing for ${item.name || "product"}`,
        });
      }

      if (!item.name) {
        return res.status(400).json({
          message: "Product name is required",
        });
      }

      if (item.price === undefined || Number(item.price) < 0) {
        return res.status(400).json({
          message: `Invalid price for ${item.name}`,
        });
      }

      if (!item.quantity || Number(item.quantity) < 1) {
        return res.status(400).json({
          message: `Invalid quantity for ${item.name}`,
        });
      }
    }

    if (!shippingAddress) {
      return res.status(400).json({
        message: "Shipping address is required",
      });
    }

    if (!shippingAddress.name?.trim()) {
      return res.status(400).json({
        message: "Full name is required",
      });
    }

    if (!shippingAddress.email?.trim()) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    if (!shippingAddress.phone?.trim()) {
      return res.status(400).json({
        message: "Phone number is required",
      });
    }

    if (!shippingAddress.address?.trim()) {
      return res.status(400).json({
        message: "Address is required",
      });
    }

    if (!shippingAddress.city?.trim()) {
      return res.status(400).json({
        message: "City is required",
      });
    }

    const order = await Order.create({
      user: req.user.id,

      items: items.map((item) => ({
        product: item.product,
        name: item.name,
        image: item.image || "",
        price: Number(item.price),
        quantity: Number(item.quantity),
      })),

      shippingAddress: {
        name: shippingAddress.name.trim(),
        email: shippingAddress.email.trim(),
        phone: shippingAddress.phone.trim(),
        address: shippingAddress.address.trim(),
        city: shippingAddress.city.trim(),
        postalCode: shippingAddress.postalCode?.trim() || "",
        notes: shippingAddress.notes?.trim() || "",
      },

      subtotal: Number(subtotal) || 0,
      shipping: Number(shipping) || 0,
      insurance: Number(insurance) || 0,
      vat: Number(vat) || 0,
      total: Number(total) || 0,

      paymentMethod: selectedPaymentMethod,

      paymentStatus: "pending",

      paymentTransactionId: "",

      paymentReference: "",
    });

    console.log("=================================");
    console.log("ORDER CREATED:", order._id);
    console.log("PAYMENT METHOD:", selectedPaymentMethod);
    console.log("TOTAL:", order.total);
    console.log("=================================");

    // ==========================================
    // COD
    // ==========================================

    if (selectedPaymentMethod === "Cash on Delivery") {
      return res.status(201).json({
        message: "Order placed successfully",
        paymentRequired: false,
        paymentMethod: "Cash on Delivery",
        order,
      });
    }

    // ==========================================
    // ONLINE PAYMENT
    // ==========================================

    return res.status(201).json({
      message: "Order created. Payment required.",
      paymentRequired: true,
      paymentMethod: selectedPaymentMethod,
      order,
    });
  } catch (error) {
    console.error("========== CREATE ORDER ERROR ==========");
    console.error(error);

    return res.status(500).json({
      message: "Failed to create order",
      error: error.message,
    });
  }
};

// ==========================================
// GET MY ORDERS
// ==========================================

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("GET MY ORDERS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

// ==========================================
// CANCEL ORDER
// ==========================================

const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.status !== "pending") {
      return res.status(400).json({
        message: "Only pending orders can be cancelled",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({
        message: "Paid orders cannot be cancelled from this page",
      });
    }

    order.status = "cancelled";

    await order.save();

    return res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.error("CANCEL ORDER ERROR:", error);

    return res.status(500).json({
      message: "Failed to cancel order",
    });
  }
};

// ==========================================
// ADMIN GET ALL ORDERS
// ==========================================

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({
      createdAt: -1,
    });

    return res.status(200).json({
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("GET ALL ORDERS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch all orders",
    });
  }
};

// ==========================================
// ADMIN UPDATE ORDER STATUS
// ==========================================

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    const updatedOrder = await Order.findById(order._id).populate(
      "user",
      "name email",
    );

    return res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("UPDATE ORDER STATUS ERROR:", error);

    return res.status(500).json({
      message: "Failed to update order status",
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
};
