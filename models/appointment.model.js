// import mongoose from "mongoose";

// const AppointmentSchema = new mongoose.Schema({
//   doctorID: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Doctor",
//     required: true,
//   },
//   patientID: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Patient",
//     required: true,
//   },
//   roomID: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Room",
//   },
//   date: {
//     type: Date,
//     required: true, // Appointment ki date/time
//   },
//   status: {
//     type: String,
//     enum: ["scheduled", "completed", "canceled"],
//     default: "scheduled",
//   },
//   notes: {
//     type: String,
//     default: "", // Notes like diagnosis or doctor remarks
//   },
// }, { timestamps: true });

// const Appointment = mongoose.model("Appointment", AppointmentSchema);
// export default Appointment;



import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  doctorID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  patientID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled'],
    default: 'scheduled'
  }
}, {
  timestamps: true
});

const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;