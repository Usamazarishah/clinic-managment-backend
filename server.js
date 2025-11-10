// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import connectDB from './config/db.js';
// import cloudinary from './utils/cloudinary.js';

// import patientRoutes from "./routes/patient.route.js";
// import doctorRoutes from "./routes/doctor.route.js";
// import roomRoutes from "./routes/room.route.js";
// import appointmentRoutes from "./routes/appointment.route.js";
// import userRoutes from "./routes/user.route.js"; 

// // Middlewares
// import { authorizeUser } from "./middleware/authMiddleware.js";
// import cookieParser from 'cookie-parser';


// dotenv.config();

// const app = express();

// // ✅ Define PORT properly
// const PORT = process.env.PORT || 5000;

// // ✅ Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use(cors({
//   origin: process.env.FRONTEND_URL || '*',
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

// // ✅ Cloudinary config
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

// // Routes
// app.use("/api/users", userRoutes);
// app.use("/api/patients", authorizeUser, patientRoutes);
// app.use("/api/doctors", authorizeUser, doctorRoutes);
// app.use("/api/rooms", authorizeUser, roomRoutes);
// app.use("/api/appointments", authorizeUser, appointmentRoutes);


// // Base Route
// app.get("/", (req, res) => {
//   res.send("Clinic Management System API is running...");
// });

// // MongoDB connect
// connectDB();

// // Export for Vercel
// export default app;

// // Local run
// if (process.env.NODE_ENV !== "production") {
//   app.listen(PORT, () => {
//     console.log(`✅ Server running locally on http://localhost:${PORT}`);
//   });
// }



import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';

// Routes
import authRoutes from './routes/auth.route.js';
import adminRoutes from './routes/admin.route.js';
import doctorRoutes from './routes/doctor.route.js';
import patientRoutes from './routes/patient.route.js';
import appointmentRoutes from './routes/appointment.route.js';
import roomRoutes from './routes/room.route.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Connect Database
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/rooms', roomRoutes);

// Home Route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Clinic Management API is running',
    status: 'active'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});