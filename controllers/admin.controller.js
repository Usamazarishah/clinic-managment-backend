// import Doctor from "../models/doctor.model.js";
// import User from "../models/user.model.js";

// // ✅ Add New Doctor (with linked user account)
// export const addDoctor = async (req, res) => {
//   try {
//     const { userID, specialty, experience, availability } = req.body;

//     // Check if the user exists and is a doctor
//     const user = await User.findById(userID);

//     if (!user) {
//       return res.status(404).json({ message: "Linked user not found" });
//     }

//     if (user.role !== "doctor") {
//       return res.status(400).json({ message: "Linked user is not a doctor" });
//     }

//     // Create doctor profile
//     const newDoctor = await Doctor.create({
//       userID,
//       specialty,
//       experience,
//       availability,
//     });

//     res.status(201).json({
//       message: "Doctor profile created successfully",
//       doctor: newDoctor,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error adding doctor", error: error.message });
//   }
// };

// // ✅ Get All Doctors (with user info)
// export const getAllDoctors = async (req, res) => {
//   try {
//     const doctors = await Doctor.find().populate("userID", "name email role");

//     res.status(200).json({ doctors });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching doctors", error: error.message });
//   }
// };

// // ✅ Update Doctor Details
// export const updateDoctor = async (req, res) => {
//   try {
//     const { doctorId } = req.params;
//     const updateData = req.body;

//     const updatedDoctor = await Doctor.findByIdAndUpdate(doctorId, updateData, {
//       new: true,
//     });

//     if (!updatedDoctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }

//     res.status(200).json({
//       message: "Doctor details updated successfully",
//       doctor: updatedDoctor,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating doctor", error: error.message });
//   }
// };

// // ✅ Delete Doctor
// export const deleteDoctor = async (req, res) => {
//   try {
//     const { doctorId } = req.params;

//     const deletedDoctor = await Doctor.findByIdAndDelete(doctorId);

//     if (!deletedDoctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }

//     res.status(200).json({ message: "Doctor deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting doctor", error: error.message });
//   }
// };



import User from '../models/user.model.js';
import Doctor from '../models/doctor.model.js';
import bcrypt from 'bcryptjs';

// Add Doctor
export const addDoctor = async (req, res) => {
  try {
    const { name, email, password, specialty, experience, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'doctor'
    });

    const doctor = await Doctor.create({
      userID: user._id,
      specialty,
      experience,
      phone
    });

    res.status(201).json({
      message: 'Doctor added successfully',
      doctor: {
        id: doctor._id,
        name: user.name,
        email: user.email,
        specialty: doctor.specialty
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error adding doctor', error: error.message });
  }
};

// Get All Doctors
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate('userID', 'name email');
    res.status(200).json({ doctors });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctors', error: error.message });
  }
};

// Delete Doctor
// export const deleteDoctor = async (req, res) => {
//   try {
//     const { doctorId } = req.params;

//     const doctor = await Doctor.findById(doctorId);
//     if (!doctor) {
//       return res.status(404).json({ message: 'Doctor not found' });
//     }

//     await User.findByIdAndDelete(doctor.userID);
//     await Doctor.findByIdAndDelete(doctorId);

//     res.status(200).json({ message: 'Doctor deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ message: 'Error deleting doctor', error: error.message });
//   }
// };

export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Find the doctor first
    const doctor = await Doctor.findById(id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // 2️⃣ Delete doctor profile
    await Doctor.findByIdAndDelete(id);

    // 3️⃣ Also delete linked user (doctor.userID)
    if (doctor.userID) {
      await User.findByIdAndDelete(doctor.userID);
    }

    res.status(200).json({
      message: "Doctor deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting doctor",
      error: error.message,
    });
  }
};

export const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;      // Doctor ID
    const updates = req.body;       // Updated data from request body

    // Step 1: Check if doctor exists
    const doctor = await Doctor.findById(id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Step 2: Update doctor info
    const updatedDoctor = await Doctor.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    // Step 3: Also update user info if linked
    if (doctor.userID) {
      const userUpdates = {};
      if (updates.name) userUpdates.name = updates.name;
      if (updates.email) userUpdates.email = updates.email;
      if (updates.phone) userUpdates.phone = updates.phone;

      await User.findByIdAndUpdate(doctor.userID, userUpdates);
    }

    // Step 4: Send success response
    res.status(200).json({
      message: "Doctor updated successfully",
      doctor: updatedDoctor,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update doctor",
      error: error.message,
    });
  }
};
