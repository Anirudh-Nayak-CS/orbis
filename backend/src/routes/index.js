import express from 'express';
import authRoutes from './auth.js';
import eventRoutes from './events.js';
import projectRoutes from './projects.js'; // Import projectRoutes
import { checkJwt } from '../middleware/auth.js'; 

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/events', checkJwt, eventRoutes); // Protected route
router.use('/projects',projectRoutes); // Protect project routes

export default router; 