import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String 
  },
  otp: { 
    type: String, 
    required: true 
  },
  type: {
    type: String,
    enum: ["password_reset", "email_verification", "phone_verification"],
    default: "password_reset"
  },
  expiresAt: { 
    type: Date, 
    required: true 
  },
  used: {
    type: Boolean,
    default: false
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Auto-delete OTPs after expiration
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Otp", otpSchema);