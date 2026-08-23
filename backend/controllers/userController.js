const User = require("../models/User");
const bcrypt = require("bcryptjs");

const createUsers = async (req, res,) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "please fill all required fields",
            });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password,
            role: role || "user",
        });
        return res.status(201).json({
            message: "User created sucessfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};



// Read user 

const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        return res.status(200).json({
            message: "User fetched sucessfully",
            users,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};



const getUsersById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json({
            message: "User fetched sucessfully",
            user,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

// Update users 

const updateUsers = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;
        const user = await User.findByIdAndUpdate(
            id,
            {
                name,
                email,
                role,
            },
            {
                new: true,
            }
        );
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json({
            message: "User updated sucessfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

// Delete Users

const deleteUsers = async (req, res) => {
    try {
        const { id } = req.params
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json({
            message: "User deleted sucessfully",
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};


module.exports = { createUsers, getUsers, getUsersById, updateUsers, deleteUsers };