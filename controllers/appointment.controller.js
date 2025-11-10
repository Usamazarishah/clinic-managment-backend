// import Appointment from "../models/appointment.model.js";

// // Create a new appointment
// export const createAppointment = async (req, res) => {
//   try {
//     const newAppointment = new Appointment(req.body);
//     await newAppointment.save();
//     res.status(201).json({ message: "Appointment created successfully", newAppointment });
//   } catch (error) {
//     res.status(500).json({ message: "Error creating appointment", error });
//   }
// };

// // Get all appointments
// export const getAppointments = async (req, res) => {
//   try {
//     const appointments = await Appointment.find()
//       .populate("doctorID", "name specialization")
//       .populate("patientID", "name age")
//       .populate("roomID", "roomNumber");

//     res.status(200).json(appointments);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching appointments", error });
//   }
// };

// // Get a single appointment by ID
// export const getAppointmentById = async (req, res) => {
//   try {
//     const appointment = await Appointment.findById(req.params.id)
//       .populate("doctorID", "name specialization")
//       .populate("patientID", "name age")
//       .populate("roomID", "roomNumber");

//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     res.status(200).json(appointment);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching appointment", error });
//   }
// };

// // Update an appointment by ID
// export const updateAppointment = async (req, res) => {
//   try {
//     const updatedAppointment = await Appointment.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );

//     if (!updatedAppointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     res.status(200).json({ message: "Appointment updated successfully", updatedAppointment });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating appointment", error });
//   }
// };

// // Delete an appointment by ID
// export const deleteAppointment = async (req, res) => {
//   try {
//     const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id);

//     if (!deletedAppointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     res.status(200).json({ message: "Appointment deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting appointment", error });
//   }
// };



import Appointment from '../models/appointment.model.js';
import Patient from '../models/patient.model.js';
import Doctor from '../models/doctor.model.js';

// Create Appointment
export const createAppointment = async (req, res) => {
  try {
    const { doctorID, appointmentDate, timeSlot, symptoms } = req.body;

    // Get patient ID
    const patient = await Patient.findOne({ userID: req.user._id });
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient profile not found'
      });
    }

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorID);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      doctorID,
      patientID: patient._id,
      appointmentDate,
      timeSlot,
      symptoms
    });

    // Update patient's appointments
    await Patient.findByIdAndUpdate(
      patient._id,
      { $push: { appointments: appointment._id } }
    );

    // Update doctor's appointments
    await Doctor.findByIdAndUpdate(
      doctorID,
      { $push: { appointments: appointment._id } }
    );

    const newAppointment = await Appointment.findById(appointment._id)
      .populate('doctorID')
      .populate('patientID');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment: newAppointment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating appointment',
      error: error.message
    });
  }
};

// Get All Appointments (Admin only)
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('doctorID')
      .populate('patientID')
      .populate('roomID')
      .sort({ appointmentDate: -1 });

    res.status(200).json({
      success: true,
      appointments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching appointments',
      error: error.message
    });
  }
};

// Get Single Appointment
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('doctorID')
      .populate('patientID')
      .populate('roomID');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.status(200).json({
      success: true,
      appointment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching appointment',
      error: error.message
    });
  }
};

// Update Appointment
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('doctorID')
      .populate('patientID')
      .populate('roomID');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment updated successfully',
      appointment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating appointment',
      error: error.message
    });
  }
};

// Delete Appointment
export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Remove from patient's appointments
    await Patient.findByIdAndUpdate(
      appointment.patientID,
      { $pull: { appointments: appointment._id } }
    );

    // Remove from doctor's appointments
    await Doctor.findByIdAndUpdate(
      appointment.doctorID,
      { $pull: { appointments: appointment._id } }
    );

    await Appointment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Appointment deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting appointment',
      error: error.message
    });
  }
};