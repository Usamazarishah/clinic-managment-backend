// import Doctor from "../models/doctor.model.js";
// import Appointment from "../models/appointment.model.js"; // If using appointments
// import User from "../models/user.model.js";

// // ✅ Get Doctor Profile (Self)
// export const getDoctorProfile = async (req, res) => {
//   try {
//     const doctorId = req.User.id; // Coming from auth middleware

//     const doctor = await Doctor.findOne({ userID: doctorId }).populate("userID", "name email");

//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor profile not found" });
//     }

//     res.status(200).json({ doctor });
//   } catch (error) {
//     res.status(500).json({ message: "Error getting profile", error: error.message });
//   }
// };

// // ✅ Update Availability (Self)
// export const updateAvailability = async (req, res) => {
//   try {
//     const doctorId = req.user.id;
//     const { availability } = req.body;

//     const doctor = await Doctor.findOneAndUpdate(
//       { userID: doctorId },
//       { availability },
//       { new: true }
//     );

//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }

//     res.status(200).json({
//       message: "Availability updated successfully",
//       doctor,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating availability", error: error.message });
//   }
// };

// // ✅ Get All Appointments of Doctor
// export const getDoctorAppointments = async (req, res) => {
//   try {
//     const doctor = await Doctor.findOne({ userID: req.user.id });

//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }

//     const appointments = await Appointment.find({ doctor: doctor._id }).populate("patient");

//     res.status(200).json({ appointments });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching appointments", error: error.message });
//   }
// };

// // ✅ Update Appointment Status (Scheduled, Completed, Cancelled)
// export const updateAppointmentStatus = async (req, res) => {
//   try {
//     const { appointmentId } = req.params;
//     const { status } = req.body;

//     const appointment = await Appointment.findByIdAndUpdate(
//       appointmentId,
//       { status },
//       { new: true }
//     );

//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     res.status(200).json({
//       message: "Appointment status updated",
//       appointment,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating appointment", error: error.message });
//   }
// };

// controllers/doctor.controller.js

import Appointment from "../models/appointment.model.js";
import Doctor from "../models/doctor.model.js";

export const getDoctorProfile = async (req, res) => {
  try {
    // Doctor data user info ke sath lao
    const doctor = await Doctor.findById(req.user.id)
      .populate("userID", "name email phone");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({
      message: "Doctor profile fetched successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch doctor profile",
      error: error.message,
    });
  }
};

export const getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id;

    // Doctor ke saare appointments fetch karo
    const appointments = await Appointment.find({ doctorID: doctorId })
      .populate("patientID", "name email phone")
      .populate("roomID", "roomNumber");

    res.status(200).json({
      message: "Appointments fetched successfully",
      total: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch appointments",
      error: error.message,
    });
  }
};
