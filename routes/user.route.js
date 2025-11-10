import express from "express";
import { registerUser, loginUser, getUserProfile } from "../controllers/user.controller.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser); // Signup
router.post("/login", loginUser);       // Login
router.get("/profile", authMiddleware, getUserProfile); // Get own profile (protected)

export default router;
