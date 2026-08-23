const express = require("express");
const router = express.Router();
const {
    createUsers,
    getUsers,
    getUsersById,
    updateUsers,
    deleteUsers,
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


router.post("/users", authMiddleware, adminMiddleware, createUsers);
router.get("/users", authMiddleware, adminMiddleware, getUsers);
router.get("/users/:id", authMiddleware, adminMiddleware, getUsersById);
router.put("/users/:id", authMiddleware, adminMiddleware, updateUsers);
router.delete("/users/:id", authMiddleware, adminMiddleware, deleteUsers);

module.exports = router;