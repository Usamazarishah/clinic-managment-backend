// import express from "express";
// import { 
//   addDoctor, 
//   getAllDoctors, 
//   updateDoctor, 
//   deleteDoctor 
// } from "../controllers/admin.controller.js";
// import { authMiddleware } from "../middleware/authMiddleware.js";
// import { isAdmin } from "../middleware/roleMiddleware.js"; // Optional (if role-based)

// const router = express.Router();

// router.post('/doctor/add', authMiddleware, isAdmin, addDoctor);
// router.get('/doctor/all', authMiddleware, isAdmin, getAllDoctors);
// router.put('/doctor/:doctorId', authMiddleware, isAdmin, updateDoctor);
// router.delete('/doctor/:doctorId', authMiddleware, isAdmin, deleteDoctor);

// export default router;


import express from 'express';
import { addDoctor, getAllDoctors, deleteDoctor, updateDoctor } from '../controllers/admin.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/doctors', authMiddleware, isAdmin, addDoctor);
router.get('/doctors', authMiddleware, isAdmin, getAllDoctors);
router.delete("/doctors/:id", authMiddleware, isAdmin, deleteDoctor);
router.put("/doctors/:id", authMiddleware, isAdmin, updateDoctor);



export default router;