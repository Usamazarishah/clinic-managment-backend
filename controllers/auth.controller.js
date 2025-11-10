// import User from '../models/user.model.js';
// import Doctor from '../models/doctor.model.js';
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';

// // Register a new user (patient or admin/doctor)
// export const registerUser = async (req, res) => {
//   const { role, name, email, password, phone } = req.body;

//   try {
//     let existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: 'Email already exists' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create user based on role
//     let user;
//     if (role === 'doctor') {
//       const newDoctor = await Doctor.create({ name, email, phone, password: hashedPassword });
//       user = newDoctor;
//     } else {
//       user = await User.create({ name, email, password: hashedPassword, phone, role: 'patient' });
//     }

//     res.status(201).json({
//       message: 'User registered successfully',
//       user
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Something went wrong', error: error.message });
//   }
// };

// // Login controller
// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Try to find user in all collections
//     let user = await User.findOne({ email });

//     if (!user) return res.status(404).json({ message: 'User not found' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: '1d' }
//     );

//     res.status(200).json({
//       message: 'Login successful',
//       token,
//       user
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Something went wrong', error: error.message });
//   }
// };

// // Get authenticated user (profile)
// export const getProfile = async (req, res) => {
//   const { id, role } = req.user;

//   try {
//     let user;

//     if (role === 'doctor') {
//       user = await Doctor.findById(id);
//     } else {
//       user = await User.findById(id);
//     }

//     res.status(200).json({ user });
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching profile', error: error.message });
//   }
// };


import User from '../models/user.model.js';
import Patient from '../models/patient.model.js';
import Doctor from '../models/doctor.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Generate JWT Token
const generateToken = (user, res) => {
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return token;
};

// Patient Registration
export const registerPatient = async (req, res) => {
  try {
    const { name, email, password, gender, age, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'patient'
    });

    const patient = await Patient.create({
      userID: user._id,
      gender,
      age,
      phone
    });

    const token = generateToken(user, res);

    res.status(201).json({
      message: 'Patient registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(user, res);

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

// Get Profile
export const getProfile = async (req, res) => {
  try {
    const user = req.user;
    let profile = { user };

    if (user.role === 'doctor') {
      const doctor = await Doctor.findOne({ userID: user._id });
      profile.doctor = doctor;
    } else if (user.role === 'patient') {
      const patient = await Patient.findOne({ userID: user._id });
      profile.patient = patient;
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

// Logout
export const logout = (req, res) => {
  res.clearCookie('token');
  res.status(200).json({ message: 'Logged out successfully' });
};