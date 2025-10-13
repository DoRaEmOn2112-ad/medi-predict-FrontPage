// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true 
  },
  role: { 
    type: String, 
    enum: ["patient", "doctor", "hospital"], 
    required: true 
  },
  firstName: { 
    type: String, 
    required: true 
  },
  lastName: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String 
  },
  
  // Patient-specific fields
  patientProfile: {
    dateOfBirth: Date,
    bloodGroup: String,
    allergies: [String],
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    }
  },
  
  // Doctor-specific fields
  doctorProfile: {
    specialization: String,
    licenseNumber: String,
    qualifications: [String],
    yearsOfExperience: Number,
    availableForAppointments: { type: Boolean, default: true }
  },
  
  // Hospital-specific fields
  hospitalProfile: {
    hospitalName: String,
    licenseNumber: String,
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    },
    numberOfBeds: Number,
    facilities: [String]
  },
  
  // Common timestamps
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Update the updatedAt field before saving
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Custom validation for role-specific fields
  if (this.role === 'doctor') {
    if (!this.doctorProfile?.specialization || !this.doctorProfile?.licenseNumber) {
      return next(new Error('Specialization and license number are required for doctors'));
    }
  }
  
  if (this.role === 'hospital') {
    if (!this.hospitalProfile?.hospitalName || !this.hospitalProfile?.licenseNumber) {
      return next(new Error('Hospital name and license number are required for hospitals'));
    }
  }
  
  next();
});

// Index for better query performance
userSchema.index({ email: 1, role: 1 });

export default mongoose.model("User", userSchema);