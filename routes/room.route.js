// import express from "express";
// import {
//   addRoom,
//   getAllRooms,
//   getRoomById,
//   updateRoom,
//   deleteRoom,
// } from "../controllers/room.controller.js";
// import authMiddleware from "../middleware/authMiddleware.js";
// import { isAdmin } from "../middleware/roleMiddleware.js";

// const router = express.Router();

// // Admin-only routes
// router.post("/", authMiddleware, isAdmin, addRoom);          // Create room
// router.get("/", authMiddleware, isAdmin, getAllRooms);       // Get all rooms
// router.get("/:roomId", authMiddleware, isAdmin, getRoomById); // Get single room
// router.put("/:roomId", authMiddleware, isAdmin, updateRoom); // Update room
// router.delete("/:roomId", authMiddleware, isAdmin, deleteRoom); // Delete room

// export default router;


import express from 'express';
import { addRoom, getAllRooms } from '../controllers/room.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, isAdmin, addRoom);
router.get('/', authMiddleware, isAdmin, getAllRooms);

export default router;