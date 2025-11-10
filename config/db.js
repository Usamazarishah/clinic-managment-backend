// import mongoose from 'mongoose';
// import User from '../models/user.model.js';
// import bcrypt from 'bcryptjs';

// const connectDB = async () => {
//     try {
//         const conn = await mongoose.connect(process.env.MONGO_URI);

//         console.log(`✅ MongoDB connected: ${conn.connection.host}`);

//         const hashedPassword = await bcrypt.hash('admin@123', 10);
//         const email = "admin1@yopmail.com";
//         const user = await User.find({email});
//         if(!user){
//             await User.create({ name:"Super Admin", email, password: hashedPassword, role: 'admin' });
//         }
//     } catch (error) {
//         console.error(`❌ MongoDB connection error: ${error.message}`);
//         process.exit(1); // Exit process with failure
//     }
// };

// export default connectDB;



// import mongoose from 'mongoose';
// import User from '../models/user.model.js';
// import bcrypt from 'bcryptjs';

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log('MongoDB Connected');

//     // Create admin if not exists
//     const adminExists = await User.findOne({ email: 'admin@clinic.com' });
//     if (!adminExists) {
//       const hashedPassword = await bcrypt.hash('admin123', 10);
//       await User.create({
//         name: 'Admin',
//         email: 'admin@clinic.com',
//         password: hashedPassword,
//         role: 'admin'
//       });
//       console.log('Admin user created');
//     }
//   } catch (error) {
//     console.log('Database connection failed:', error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;

import mongoose from 'mongoose';
import User from '../models/user.model.js';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Create admin if not exists
    const adminExists = await User.findOne({ email: 'admin@clinic.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@clinic.com',
        password: 'admin123', // 🔹 plain password (Mongoose will hash it)
        role: 'admin'
      });
      console.log('✅ Admin user created');
    }
  } catch (error) {
    console.log('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
