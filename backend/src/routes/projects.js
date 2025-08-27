import express from 'express';
import { getEventProjects, submitProject,getProjects, getProjectById } from '../controllers/projects.js';
import { authenticateUser } from '../middleware/auth.js';
import { validate, projectSchema } from '../middleware/validate.js';
import { checkJwt } from '../middleware/auth.js';

const router = express.Router();

router.get('/events/:eventId/projects', authenticateUser, getEventProjects);
router.post('/',
  checkJwt, 
  authenticateUser,
  validate(projectSchema), submitProject);
router.get('/',getProjects)                 /* NEW ENDPOINT */   
router.get('/:id',getProjectById);         /* NEW ENDPOINT */     

export default router; 