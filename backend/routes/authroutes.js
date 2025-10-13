// routes/authRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Otp from "../models/Otp.js";
import { sendOtpEmail } from "../utils/sendEmail.js";
import { sendOtpSMS } from "../utils/sendSMS.js";

const router = express.Router();

// Generate random OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Request OTP for password reset
router.post("/request-password-reset", async (req, res) => {
  try {
    const { email, phone } = req.body;

    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        message: "Email or phone number is required"
      });
    }

    // Find user by email or phone
    const user = await User.findOne({
      $or: [{ email }, { phone }]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found with provided email or phone"
      });
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Save OTP to database
    const newOtp = new Otp({
      email: user.email,
      phone: user.phone,
      otp,
      type: "password_reset",
      expiresAt
    });

    await newOtp.save();

    let otpSent = false;
    let sentVia = [];

    // Send OTP via email
    if (email) {
      const emailSent = await sendOtpEmail(user.email, otp, `${user.firstName} ${user.lastName}`);
      if (emailSent) {
        otpSent = true;
        sentVia.push("email");
      }
    }

    // Send OTP via SMS
    if (phone) {
      const smsResult = await sendOtpSMS(user.phone, otp);
      if (smsResult.success) {
        otpSent = true;
        sentVia.push("sms");
      }
    }

    if (!otpSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP via any channel"
      });
    }

    res.json({
      success: true,
      message: `OTP sent successfully via ${sentVia.join(' and ')}`,
      sentVia,
      // In production, don't send OTP back in response
      // This is just for testing
      otp: process.env.NODE_ENV === 'development' ? otp : undefined
    });

  } catch (error) {
    console.error("Password reset request error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during password reset request",
      error: error.message
    });
  }
});

// Verify OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, phone, otp } = req.body;

    // Find valid OTP
    const validOtp = await Otp.findOne({
      $or: [{ email }, { phone }],
      otp,
      used: false,
      expiresAt: { $gt: new Date() }
    });

    if (!validOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP"
      });
    }

    // Mark OTP as used
    validOtp.used = true;
    await validOtp.save();

    // Find user to get ID
    const user = await User.findOne({
      $or: [{ email: validOtp.email }, { phone: validOtp.phone }]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Generate reset token
    const resetToken = jwt.sign(
      { 
        userId: user._id,
        type: 'password_reset'
      },
      process.env.JWT_SECRET || "yourSecretKey",
      { expiresIn: "15m" }
    );

    res.json({
      success: true,
      message: "OTP verified successfully",
      resetToken
    });

  } catch (error) {
    console.error("OTP verification error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during OTP verification",
      error: error.message
    });
  }
});

// Reset password with valid token
router.post("/reset-password", async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    if (!resetToken || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Reset token and new password are required"
      });
    }

    // Verify reset token
    const decoded = jwt.verify(resetToken, process.env.JWT_SECRET || "yourSecretKey");
    
    if (decoded.type !== 'password_reset') {
      return res.status(400).json({
        success: false,
        message: "Invalid reset token"
      });
    }

    // Find user and update password
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    user.password = hashedPassword;
    await user.save();

    res.json({
      success: true,
      message: "Password reset successfully"
    });

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset token"
      });
    }
    
    console.error("Password reset error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during password reset",
      error: error.message
    });
  }
});

// Login route
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    const user = await User.findOne({ email, role });
    if (!user) {
      return res.status(400).json({ 
        success: false,
        message: "User not found with these credentials" 
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid credentials" 
      });
    }

    const token = jwt.sign(
      { 
        id: user._id, 
        role: user.role,
        email: user.email 
      }, 
      process.env.JWT_SECRET || "yourSecretKey", 
      { expiresIn: "24h" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
        specialization: user.doctorProfile?.specialization,
        hospitalName: user.hospitalProfile?.hospitalName,
        licenseNumber: user.doctorProfile?.licenseNumber || user.hospitalProfile?.licenseNumber
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ 
      success: false,
      message: "Server error during login",
      error: error.message 
    });
  }
});

// Register route - FIXED
router.post("/register", async (req, res) => {
  try {
    const { 
      email, 
      password, 
      role, 
      firstName, 
      lastName, 
      phone,
      specialization, 
      hospitalName, 
      licenseNumber 
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: "User already exists with this email" 
      });
    }

    // Validate role-specific requirements
    if (role === 'doctor') {
      if (!specialization || !licenseNumber) {
        return res.status(400).json({
          success: false,
          message: "Specialization and license number are required for doctors"
        });
      }
    }

    if (role === 'hospital') {
      if (!hospitalName || !licenseNumber) {
        return res.status(400).json({
          success: false,
          message: "Hospital name and license number are required for hospitals"
        });
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Build user data
    const userData = {
      email,
      password: hashedPassword,
      role,
      firstName,
      lastName,
      phone,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Add role-specific profiles
    if (role === 'doctor') {
      userData.doctorProfile = {
        specialization,
        licenseNumber,
        availableForAppointments: true
      };
    } else if (role === 'hospital') {
      userData.hospitalProfile = {
        hospitalName,
        licenseNumber
      };
    } else if (role === 'patient') {
      userData.patientProfile = {};
    }

    // Create and save user
    const newUser = new User(userData);
    await newUser.save();

    // Generate token
    const token = jwt.sign(
      { 
        id: newUser._id, 
        role: newUser.role,
        email: newUser.email 
      }, 
      process.env.JWT_SECRET || "yourSecretKey", 
      { expiresIn: "24h" }
    );

    // Prepare response data
    const responseData = {
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        phone: newUser.phone
      }
    };

    // Add role-specific data to response
    if (newUser.doctorProfile) {
      responseData.user.specialization = newUser.doctorProfile.specialization;
      responseData.user.licenseNumber = newUser.doctorProfile.licenseNumber;
    } else if (newUser.hospitalProfile) {
      responseData.user.hospitalName = newUser.hospitalProfile.hospitalName;
      responseData.user.licenseNumber = newUser.hospitalProfile.licenseNumber;
    }

    res.status(201).json(responseData);

  } catch (error) {
    console.error("Registration error:", error);
    
    // Handle specific validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: "Validation failed: " + Object.values(error.errors).map(e => e.message).join(', ')
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: "Server error during registration",
      error: error.message 
    });
  }
});

export default router;