import express from 'express';
import { getEventProjects, submitProject } from '../controllers/projects.js';
import { authenticateUser } from '../middleware/auth.js';
import { validate, projectSchema } from '../middleware/validate.js';
import { upload } from '../middleware/multer.js';

const router = express.Router();

router.get('/events/:eventId/projects', authenticateUser, getEventProjects);
router.post('/projects', 
  upload.fields([{ name: 'images', maxCount: 3 }]),
  authenticateUser, validate(projectSchema), submitProject);

export default router; 