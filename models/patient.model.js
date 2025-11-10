// import mongoose from "mongoose";

// const PatientSchema = new mongoose.Schema({
//     userID: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true,
//     },
//     gender: {
//         type: String,
//         enum: ["Male", "Female", "Other"],
//         required: true,
//     },
//     age: {
//         type: Number,
//         required: true,
//     },
//     medicalHistory: {
//         type: [String], // Array of previous diseases or health conditions
//         default: [],
//     },
//     appointments: [
//         {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "Appointment", // referring to Appointment model
//         },
//     ],
// }, { timestamps: true });

// const Patient = mongoose.model("Patient", PatientSchema);
// export default Patient;


import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  phone: String,
  address: String
}, {
  timestamps: true
});

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;