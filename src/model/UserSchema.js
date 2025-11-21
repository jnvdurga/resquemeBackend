import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

/* ----------------------------------------
   CARETAKER SUB-SCHEMAS
----------------------------------------- */

// Permanent caretaker (OTP needed once)
const PermanentCaretakerSchema = new mongoose.Schema({
  caretakerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  otpVerified: { type: Boolean, default: false },
  addedAt: { type: Date, default: Date.now }
});

// Temporary caretaker (OTP required & expires)
const TemporaryCaretakerSchema = new mongoose.Schema({
  caretakerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  otpVerified: { type: Boolean, default: false },
  expiresAt: Date
});

// Safe Zones
const SafeZoneSchema = new mongoose.Schema({
  name: String,
  lat: Number,
  lng: Number,
  radius: { type: Number, default: 100 }  // meters
});

/* ----------------------------------------
   MAIN USER SCHEMA
----------------------------------------- */

const UserSchema = new mongoose.Schema(
  {
    uniqueId: { type: String, default: uuidv4, unique: true },

    /* -------------------------
       BASIC INFO
    ---------------------------- */
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    /* -------------------------
       ROLE SYSTEM
    ---------------------------- */
    role: {
      type: String,
      enum: ["user", "caretaker", "volunteer", "police", "rescue_worker", "admin"],
      default: "user"
    },

    /* -------------------------
       EMERGENCY CONTACTS
    ---------------------------- */
    emergencyContacts: [
      {
        name: String,
        phone: String,
        relation: String
      }
    ],

    /* -------------------------
       OTP VERIFICATION
    ---------------------------- */
    emailOTP: String,
    phoneOTP: String,
    emailOTPExpiry: Date,
    phoneOTPExpiry: Date,
   
    isEmailVerified: { type: Boolean, default: false },
    isPhoneVerified: { type: Boolean, default: false },

    /* -------------------------
       CARETAKER ACCESS
    ---------------------------- */
    permanentCaretakers: [PermanentCaretakerSchema],
    temporaryCaretakers: [TemporaryCaretakerSchema],

    caretakerAccessOTP: String,
    caretakerOTPExpiry: Date,

    privateMode: { type: Boolean, default: false }, // caretakers blocked
    safeZones: [SafeZoneSchema],

    /* -------------------------
       DEVICE INFO
    ---------------------------- */
    deviceId: String,
    deviceModel: String,
    deviceOS: String,
    trustedDevices: [String],

    /* -------------------------
       LOCATION TRACKING
    ---------------------------- */
    lastLocation: {
      lat: Number,
      lng: Number,
      timestamp: Date
    },

    locationHistory: [
      {
        lat: Number,
        lng: Number,
        timestamp: Date
      }
    ],

    /* -------------------------
       SOS SYSTEM
    ---------------------------- */
    sosActive: { type: Boolean, default: false },
    sosStartTime: Date,

    sosAcceptedBy: [
      {
        volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        acceptedAt: Date,
        arrived: { type: Boolean, default: false }
      }
    ],

    policeNotified: { type: Boolean, default: false },

    /* -------------------------
       HEALTH & DRIVING DATA
    ---------------------------- */
    pulse: Number,
    bp: String,
    sugar: Number,
    crashDetected: { type: Boolean, default: false },
    drivingMode: { type: Boolean, default: false },

    /* -------------------------
       STATUS FLAGS
    ---------------------------- */
    isVerified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["safe", "alert", "distress"],
      default: "safe"
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
