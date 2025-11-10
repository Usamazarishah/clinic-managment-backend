// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const UserSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, "Name is required"], // Full name of user (doctor/patient/admin)
//   },
//   email: {
//     type: String,
//     required: [true, "Email is required"],
//     unique: true, // No two users can have same email
//     match: [
//       /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
//       "Please enter a valid email address",
//     ],
//   },
//   password: {
//     type: String,
//     required: [true, "Password is required"],
//     minlength: 6, // Minimum password length
//     select: false, // Don't return password by default when querying users
//   },
//   role: {
//     type: String,
//     enum: ["patient", "doctor", "admin"], // User role
//     required: true,
//     default: "patient", // Default role if not specified
//   },
// }, { timestamps: true });

// // Encrypt password before saving
// UserSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) {
//     next();
//   }
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// const User = mongoose.model("User", UserSchema);
// export default User;


import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin'],
    default: 'patient'
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model('User', userSchema);
export default User;