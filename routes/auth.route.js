// // authRoutes.js
// import express from 'express';
// import { registerUser, loginUser, getProfile } from '../controllers/auth.controller.js';
// import authMiddleware from '../middleware/authMiddleware.js';

// const router = express.Router();

// // Register user or doctor
// router.post('/register', registerUser);

// // Login
// router.post('/login', loginUser);

// // Get authenticated user profile
// router.get('/profile', authMiddleware, getProfile);

// export default router;


import express from 'express';
import { registerPatient, login, getProfile, logout } from '../controllers/auth.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register/patient', registerPatient);
router.post('/login', login);

// Protected routes
router.get('/profile', authMiddleware, getProfile);
router.post('/logout', authMiddleware, logout);

export default router;
