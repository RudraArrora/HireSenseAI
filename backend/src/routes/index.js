import { Router } from 'express';
import healthRoutes from './health.js';
import authRoutes from './auth.js';
import interviewRoutes from './interviews.js';
import resumeRoutes from './resumes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/interviews', interviewRoutes);
router.use('/resumes', resumeRoutes);

export default router;
