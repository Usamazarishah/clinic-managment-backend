// import Patient from "../models/patient.model.js";
// import User from "../models/user.model.js";

// // Create or attach patient profile
// export const createOrUpdatePatient = async (req, res) => {
//   try {
//     const { userID, gender, age, medicalHistory } = req.body;

//     // Check if user exists and is a patient
//     const user = await User.findById(userID);
//     if (!user) {
//       return res.status(404).json({ message: "Linked user not found" });
//     }

//     if (user.role !== "patient") {
//       return res.status(400).json({ message: "Linked user is not a patient" });
//     }

//     // Update existing patient profile or create a new one
//     const patient = await Patient.findOneAndUpdate(
//       { userID },
//       { gender, age, medicalHistory },
//       { new: true, upsert: true }
//     );

//     res.status(200).json({
//       message: "Patient profile saved successfully",
//       patient,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error saving patient", error: error.message });
//   }
// };

// // Get My Patient Profile (individual user)
// export const getMyPatientProfile = async (req, res) => {
//   try {
//     const { id } = req.user;

//     const patient = await Patient.findOne({ userID: id }).populate("userID", "name email role");

//     if (!patient) {
//       return res.status(404).json({ message: "Patient profile not found" });
//     }

//     res.status(200).json({ patient });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching profile", error: error.message });
//   }
// };

// // Get All Patients (Admin only)
// export const getAllPatients = async (req, res) => {
//   try {
//     const patients = await Patient.find().populate("userID", "name email role");

//     res.status(200).json({ patients });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching patients", error: error.message });
//   }
// };


import Patient from '../models/patient.model.js';
import Appointment from '../models/appointment.model.js';

// Create Patient Profile
export const createPatientProfile = async (req, res) => {
  try {
    const { gender, age, phone, address } = req.body;

    const patient = await Patient.create({
      userID: req.user._id,
      gender,
      age,
      phone,
      address
    });

    res.status(201).json({
      message: 'Profile created successfully',
      patient
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating profile', error: error.message });
  }
};

// Get Patient Profile
export const getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userID: req.user._id });
    res.status(200).json({ patient });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

// Get Patient Appointments
export const getPatientAppointments = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userID: req.user._id });
    const appointments = await Appointment.find({ patientID: patient._id })
      .populate('doctorID')
      .sort({ date: -1 });

    res.status(200).json({ appointments });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching appointments', error: error.message });
  }
};