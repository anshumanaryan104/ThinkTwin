import express from 'express';
import { signup, signin, getCurrentUser } from '../controllers/auth.controller.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/signin', signin);

// Protected routes
router.get('/me', authenticateToken, getCurrentUser);

export default router;
