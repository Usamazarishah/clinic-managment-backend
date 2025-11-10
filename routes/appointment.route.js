// import express from "express";
// import {
//   createAppointment,
//   getAppointments,
//   getAppointmentById,
//   updateAppointment,
//   deleteAppointment,
// } from "../controllers/appointment.controller.js";
// import { isAdmin } from "../middleware/roleMiddleware.js";
// import { authorizeUser } from "../middleware/authMiddleware.js"; // Auth check for general access

// const router = express.Router();

// // Get all appointments (Only admin can access this)
// router.get("/", authorizeUser, isAdmin, getAppointments);

// // Create new appointment (Doctor or Admin)
// router.post("/", authorizeUser, createAppointment);

// // Get a specific appointment by ID (Both admin and users but only their own)
// router.get("/:id", authorizeUser, getAppointmentById);

// // Update appointment by ID (Admin or the doctor)
// router.put("/:id", authorizeUser, isAdmin, updateAppointment);

// // Delete appointment by ID (Only admin)
// router.delete("/:id", authorizeUser, isAdmin, deleteAppointment);

// export default router;



import express from 'express';
import { createAppointment, getAllAppointments } from '../controllers/appointment.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { isPatient, isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, isPatient, createAppointment);
router.get('/', authMiddleware, isAdmin, getAllAppointments);

export default router;