// import express from "express";
// import {
//   getDoctorProfile,
//   updateAvailability,
//   getDoctorAppointments,
//   updateAppointmentStatus,
// } from "../controllers/doctor.controller.js";
// import authMiddleware from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.get("/profile", authMiddleware, getDoctorProfile);
// router.put("/availability", authMiddleware, updateAvailability);
// router.get("/appointments", authMiddleware, getDoctorAppointments);
// router.put("/appointments/:appointmentId/status", authMiddleware, updateAppointmentStatus);

// export default router;


import express from 'express';
import { getDoctorProfile, getDoctorAppointments } from '../controllers/doctor.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { isDoctor } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/profile', authMiddleware, isDoctor, getDoctorProfile);
router.get('/appointments', authMiddleware, isDoctor, getDoctorAppointments);

export default router;