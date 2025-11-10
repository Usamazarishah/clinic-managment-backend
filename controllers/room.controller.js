// import Room from "../models/room.model.js";
// import Doctor from "../models/doctor.model.js";

// // ✅ Add New Room
// export const addRoom = async (req, res) => {
//   try {
//     const { roomNumber, assignedDoctor } = req.body;

//     // Check if roomNumber exists
//     const existingRoom = await Room.findOne({ roomNumber });
//     if (existingRoom) {
//       return res.status(400).json({ message: "Room number already exists" });
//     }

//     // Optional: Validate assigned doctor (if provided)
//     if (assignedDoctor) {
//       const doctorExists = await Doctor.findById(assignedDoctor);
//       if (!doctorExists) {
//         return res.status(404).json({ message: "Assigned doctor not found" });
//       }
//     }

//     const newRoom = await Room.create(req.body);
//     res.status(201).json({
//       message: "Room created successfully",
//       room: newRoom,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error creating room", error: error.message });
//   }
// };

// // ✅ Get All Rooms
// export const getAllRooms = async (req, res) => {
//   try {
//     const rooms = await Room.find().populate("assignedDoctor", "name email");
//     res.status(200).json({ rooms });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching rooms", error: error.message });
//   }
// };

// // ✅ Get Single Room by ID
// export const getRoomById = async (req, res) => {
//   try {
//     const { roomId } = req.params;
//     const room = await Room.findById(roomId).populate("assignedDoctor", "name email");

//     if (!room) {
//       return res.status(404).json({ message: "Room not found" });
//     }

//     res.status(200).json({ room });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching room", error: error.message });
//   }
// };

// // ✅ Update Room Details
// export const updateRoom = async (req, res) => {
//   try {
//     const { roomId } = req.params;
//     const updatedRoom = await Room.findByIdAndUpdate(roomId, req.body, { new: true });

//     if (!updatedRoom) {
//       return res.status(404).json({ message: "Room not found" });
//     }

//     res.status(200).json({
//       message: "Room updated successfully",
//       room: updatedRoom,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating room", error: error.message });
//   }
// };

// // ✅ Delete Room
// export const deleteRoom = async (req, res) => {
//   try {
//     const { roomId } = req.params;
//     const deletedRoom = await Room.findByIdAndDelete(roomId);

//     if (!deletedRoom) {
//       return res.status(404).json({ message: "Room not found" });
//     }

//     res.status(200).json({ message: "Room deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting room", error: error.message });
//   }
// };


import Room from '../models/room.model.js';
import Doctor from '../models/doctor.model.js';

// Add Room
export const addRoom = async (req, res) => {
  try {
    const { roomNumber, roomType, assignedDoctor, facilities } = req.body;

    // Check if room number exists
    const existingRoom = await Room.findOne({ roomNumber });
    if (existingRoom) {
      return res.status(400).json({
        success: false,
        message: 'Room number already exists'
      });
    }

    // Validate assigned doctor if provided
    if (assignedDoctor) {
      const doctor = await Doctor.findById(assignedDoctor);
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Assigned doctor not found'
        });
      }
    }

    const room = await Room.create({
      roomNumber,
      roomType,
      assignedDoctor,
      facilities
    });

    res.status(201).json({
      success: true,
      message: 'Room added successfully',
      room
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding room',
      error: error.message
    });
  }
};

// Get All Rooms
export const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate('assignedDoctor', 'specialty qualification')
      .populate({
        path: 'assignedDoctor',
        populate: {
          path: 'userID',
          select: 'name email'
        }
      });

    res.status(200).json({
      success: true,
      rooms
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching rooms',
      error: error.message
    });
  }
};

// Get Single Room
export const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('assignedDoctor')
      .populate({
        path: 'assignedDoctor',
        populate: {
          path: 'userID',
          select: 'name email'
        }
      });

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    res.status(200).json({
      success: true,
      room
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching room',
      error: error.message
    });
  }
};

// Update Room
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('assignedDoctor');

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Room updated successfully',
      room
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating room',
      error: error.message
    });
  }
};

// Delete Room
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    await Room.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Room deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting room',
      error: error.message
    });
  }
};