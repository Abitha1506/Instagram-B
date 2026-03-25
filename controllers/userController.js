const User = require("../models/userModel");
const jwt = require("jsonwebtoken");


// Generate Token
const generateToken = (id, email) => {

    return jwt.sign(
        { id, email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

};


// REGISTER USER
exports.registerUser = async (req, res) => {

    try {

        const { name, email, password, confirmpassword } = req.body;

        if (!name || !email || !password || !confirmpassword) {

            return res.status(400).json({
                message: "All fields required"
            });

        }

        if (password !== confirmpassword) {

            return res.status(400).json({
                message: "Passwords do not match"
            });

        }

        const userExists = await User.findOne({ email });

        if (userExists) {

            return res.status(400).json({
                message: "User already exists"
            });

        }

        const user = await User.create({
            name,
            email,
            password
        });

        const token = generateToken(user._id, user.email);

        res.status(201).json({

            message: "User registered successfully",
            token,
            user

        });

    }

    catch (error) {

        res.status(500).json({
            message: "Server error"
        });

    }

};



// LOGIN USER
exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user || !(await user.matchPassword(password))) {

            return res.status(401).json({
                message: "Invalid credentials"
            });

        }

        const token = generateToken(user._id, user.email);

        res.json({

            message: "Login successful",
            token,
            user

        });

    }

    catch (error) {

        res.status(500).json({
            message: "Server error"
        });

    }

};