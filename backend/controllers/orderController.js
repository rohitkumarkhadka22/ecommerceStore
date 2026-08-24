const Order = require("../models/Order");

// ===============================
// CREATE ORDER
// ===============================

const createOrder = async (req, res) => {
  try {
    console.log("========== CREATE ORDER ==========");
    console.log("Authenticated user:", req.user);
    console.log("Request body:", req.body);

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

    // USER CHECK
    if (!req.user?.id) {
      return res.status(401).json({
        message: "User authentication failed",
      });
    }

    // CART CHECK
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    // PRODUCT CHECK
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

    // SHIPPING CHECK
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

    // CREATE ORDER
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

      subtotal: Number(subtotal),
      shipping: Number(shipping),
      insurance: Number(insurance),
      vat: Number(vat),
      total: Number(total),

      paymentMethod: paymentMethod || "Cash on Delivery",
      paymentStatus:
        paymentMethod === "Cash on Delivery" ? "pending" : "pending",
      paymentTransactionId: "",
    });

    console.log("ORDER CREATED:", order._id);

    return res.status(201).json({
      message: "Order placed successfully",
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

// ===============================
// GET MY ORDERS
// ===============================

const getMyOrders = async (req, res) => {
  try {
    console.log("========== GET MY ORDERS ==========");
    console.log("Authenticated user:", req.user);

    if (!req.user?.id) {
      return res.status(401).json({
        message: "User authentication failed",
      });
    }

    const orders = await Order.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    console.log("ORDERS FOUND:", orders.length);

    return res.status(200).json({
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("========== GET MY ORDERS ERROR ==========");
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// ===============================
// CANCEL MY ORDER
// ===============================

const cancelOrder = async (req, res) => {
  try {
    console.log("========== CANCEL ORDER ==========");
    console.log("User:", req.user);
    console.log("Order ID:", req.params.id);

    if (!req.user?.id) {
      return res.status(401).json({
        message: "User authentication failed",
      });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // ONLY PENDING CAN BE CANCELLED
    if (order.status !== "pending") {
      return res.status(400).json({
        message: "Only pending orders can be cancelled",
      });
    }

    order.status = "cancelled";

    await order.save();

    console.log("ORDER CANCELLED:", order._id);

    return res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.error("========== CANCEL ORDER ERROR ==========");
    console.error(error);

    return res.status(500).json({
      message: "Failed to cancel order",
      error: error.message,
    });
  }
};

// =====================================================
// ADMIN - GET ALL ORDERS
// =====================================================

const getAllOrders = async (req, res) => {
  try {
    console.log("========== ADMIN GET ALL ORDERS ==========");
    console.log("Admin:", req.user);

    const orders = await Order.find().populate("user", "name email").sort({
      createdAt: -1,
    });

    console.log("TOTAL ORDERS:", orders.length);

    return res.status(200).json({
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("========== ADMIN GET ORDERS ERROR ==========");
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message,
    });
  }
};

// =====================================================
// ADMIN - UPDATE ORDER STATUS
// =====================================================

const updateOrderStatus = async (req, res) => {
  try {
    console.log("========== ADMIN UPDATE ORDER ==========");
    console.log("Order ID:", req.params.id);
    console.log("New status:", req.body.status);

    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!status || !allowedStatuses.includes(status)) {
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

    console.log("ORDER STATUS UPDATED:", updatedOrder._id);

    return res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("========== ADMIN UPDATE ORDER ERROR ==========");
    console.error(error);

    return res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    });
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  createOrder,
  getMyOrders,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
};
