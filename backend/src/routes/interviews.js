import { Router } from 'express';
import { createInterview, listInterviews } from '../controllers/interviewController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', listInterviews);
router.post('/', createInterview);

export default router;
