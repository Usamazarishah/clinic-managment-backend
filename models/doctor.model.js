// import mongoose from "mongoose";

// const DoctorSchema = new mongoose.Schema({
//     userID: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User", // Linking doctor to a user account
//         required: true,
//     },
//     specialty: {
//         type: String,
//         required: true, // Doctor's medical field, e.g., Cardiologist, Dentist, etc.
//     },
//     experience: {
//         type: Number,
//         default: 0, // Years of experience
//     },
//     availability: {
//         days: {
//             type: [String], // e.g., ["Monday", "Wednesday", "Friday"]
//             default: [],
//         },
//         timeSlots: {
//             type: [String], // e.g., ["10:00 AM - 1:00 PM", "3:00 PM - 6:00 PM"]
//             default: [],
//         },
//     },
//     appointments: [
//         {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "Appointment", // Referring to appointments for this doctor
//         },
//     ],
// }, { timestamps: true });

// const Doctor = mongoose.model("Doctor", DoctorSchema);
// export default Doctor;


import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  specialty: {
    type: String,
    required: true
  },
  experience: {
    type: Number,
    default: 0
  },
  phone: String
}, {
  timestamps: true
});

const Doctor = mongoose.model('Doctor', doctorSchema);
export default Doctor;