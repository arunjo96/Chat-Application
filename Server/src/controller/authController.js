
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import crypto from "crypto";
import sendEmail from "../utils/sendMail.js";




export const register = async (req, res) => {
    try {
        const { name, email, password, role, } = req.body;

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                status: "Error",
                message: "User already exists with this email"
            });
        }

        const newUser = await User.create({ name, email, password, role });
        const token = generateToken({ id: newUser.id, role: newUser.role });

        await newUser.save();

        res.status(201).json({
            status: "Success",
            message: "User created successfully",
            user,
            token
        });
    } catch (error) {
        res.status(500).json({
            status: "Error",
            message: error.message || "Server error"
        });
    } 
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                status: "Error",
                message: "Invalid Credentials"
            });
        }

        const token = generateToken({ id: user.id, role: user.role });
        res.status(200).json({
            status: "Success",
            message: "User logged in successfully",
            user,
            token
        });
    } catch (error) {
        res.status(500).json({
            status: "Error",
            message: error.message || "Server error"
        });
    } 
};

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: "Error",
                message: "User not found"
            });
        }

     const resetToken = crypto.randomBytes(32).toString("hex");


    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;
    await user.save();


    const resetlink = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

        await sendEmail({
        to: user.email,
        subject: "Password Reset Request",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #00a63e;">Password Reset Request</h2>
            <p>Hello <b>${user.name}</b>,</p>
            <p>We received a request to reset your password. Please click the button below to reset it.</p>

            <div style="text-align: center; margin: 20px 0;">
                <a href="${resetlink}" 
                style="
                    display: inline-block;
                    background-color: #00a63e;
                    color: #fff;
                    padding: 10px 25px;
                    text-decoration: none;
                    border-radius: 6px;
                    font-weight: bold;
                ">
                Reset Password
                </a>
            </div>

            <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
                <p><b>Note:</b> This link will expire in 15 minutes.</p>
            </div>

            <p>If you did not request a password reset, you can safely ignore this email.</p>

            <p>Regards,<br><b>Chat Bot AI</b></p>
            </div>
        `
        });

        res.status(200).json({
            status: "Success",
            message: "Password reset token sent to your email"
        });
    } catch (error) {
        res.status(500).json({
            status: "Error",
            message: error.message || "Server error"
        });
    } 
};


export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({
                status: "Error",
                message: "Token or new password are required"
            });
        }

        const user = await User.findOne({ resetPasswordToken: token });
        if (!user || user.resetPasswordExpire < Date.now()) {
            return res.status(401).json({
                status: "Error",
                message: "Token is invalid or expired"
            });
        }

        user.password = newPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();

        res.status(200).json({
            status: "Success",
            message: "Password reset successfully"
        });
    } catch (error) {
        res.status(500).json({
            status: "Error",
            message: error.message || "Server error"
        });
    }
};


