const user = require('../models/User');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const admin = await User.findOne({ email });

        if (!admin) {
            return res.status(404).json({
                message: "Admin is not found",
            });
        }
        if (admin.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only",
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password",
            });
        }


        const token = jwt.sign(
            {
                id: admin._id,
                role: admin.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );
        res.json({
            message: "Admin Login Sucessfully",
            token,
            admin: {
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

};

module.exports = { adminLogin };