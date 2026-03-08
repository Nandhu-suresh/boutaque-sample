import mongoose from 'mongoose';
import Admin from './server/models/Admin.js';
import dotenv from 'dotenv';
dotenv.config({ path: './server/.env' });

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(async () => {
        console.log("Connected to MongoDB");

        // Find the seeded admin
        const adminUser = await Admin.findOne({ email: 'admin1@gmail.com' });

        if (adminUser) {
            console.log("Found admin, current role:", adminUser.role);
            adminUser.role = 'admin';
            await adminUser.save();
            console.log("Updated admin role successfully.");
        } else {
            console.log("Admin not found.");
        }

        mongoose.connection.close();
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
    });
