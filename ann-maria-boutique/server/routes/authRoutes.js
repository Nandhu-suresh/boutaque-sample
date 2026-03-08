import express from 'express';
import { login, signup, seedAdmin } from '../controllers/authController.js';

const router = express.Router();

router.post('/login', login);
router.post('/signup', signup);
router.post('/seed', seedAdmin); // Route to create initial admin user

export default router;
