import Admin from '../models/Admin.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Seed initial admin user
export const seedAdmin = async (req, res) => {
    try {
        const defaultEmail = 'admin1@gmail.com';
        const defaultPassword = 'admin123';

        const existingAdmin = await Admin.findOne({ email: defaultEmail });
        if (existingAdmin) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        const hashedPassword = await bcrypt.hash(defaultPassword, 10);
        const newAdmin = new Admin({
            email: defaultEmail,
            password: hashedPassword,
            role: 'admin'
        });

        await newAdmin.save();
        res.status(201).json({ message: 'Default admin seeded successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error during seeding', error: error.message });
    }
};

// User Signup
export const signup = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await Admin.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new Admin({
            email,
            password: hashedPassword,
            role: 'user' // Default to user
        });

        await newUser.save();

        // Auto-login after signup
        const token = jwt.sign({ id: newUser._id, role: newUser.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({ message: 'Signup successful', token, email: newUser.email, role: newUser.role });
    } catch (error) {
        res.status(500).json({ message: 'Server error during signup', error: error.message });
    }
};

// Admin/User Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        let userRole = admin.role;
        // Fix for previously seeded admin without a role field
        if (!userRole && admin.email === 'admin1@gmail.com') {
            userRole = 'admin';
            admin.role = 'admin';
            await admin.save();
        } else if (!userRole) {
            userRole = 'user';
        }

        const token = jwt.sign({ id: admin._id, role: userRole }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(200).json({ message: 'Login successful', token, email: admin.email, role: userRole });
    } catch (error) {
        res.status(500).json({ message: 'Server error during login', error: error.message });
    }
};
