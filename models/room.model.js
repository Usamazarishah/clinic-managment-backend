// import mongoose from "mongoose";

// const RoomSchema = new mongoose.Schema({
//   roomNumber: {
//     type: Number,
//     required: true,
//     unique: true, // Har room number unique hoga
//   },
//   status: {
//     type: String,
//     enum: ["available", "occupied", "maintenance"],
//     default: "available",
//   },
//   assignedDoctor: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Doctor", // Doctor jis ko yeh room assign hai
//   },
//   timeSlots: [
//     {
//       type: Date, // Kis time slot mein room busy raha
//     }
//   ],
// }, { timestamps: true });

// const Room = mongoose.model("Room", RoomSchema);
// export default Room;


import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true
  },
  status: {
    type: String,
    enum: ['available', 'occupied', 'maintenance'],
    default: 'available'
  },
  assignedDoctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  }
}, {
  timestamps: true
});

const Room = mongoose.model('Room', roomSchema);
export default Room;