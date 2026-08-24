const ContactMessage = require("../models/ContactMessage");

// ==========================================
// CREATE CONTACT MESSAGE
// POST /api/contact
// ==========================================

const createContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const contactMessage = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      isRead: false,
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully.",
      contactMessage,
    });
  } catch (error) {
    console.error("CREATE CONTACT MESSAGE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send your message.",
    });
  }
};

// ==========================================
// ADMIN - GET ALL CONTACT MESSAGES
// GET /api/contact/admin
// ==========================================

const getContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    console.error("GET CONTACT MESSAGES ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch messages.",
    });
  }
};

// ==========================================
// ADMIN - MARK MESSAGE AS READ
// PUT /api/contact/admin/:id/read
// ==========================================

const markContactMessageRead = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      {
        isRead: true,
      },
      {
        new: true,
      },
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    console.error("MARK CONTACT MESSAGE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update message.",
    });
  }
};

module.exports = {
  createContactMessage,
  getContactMessages,
  markContactMessageRead,
};
