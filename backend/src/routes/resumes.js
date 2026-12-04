import { Router } from 'express';
import { createResume, listResumes } from '../controllers/resumeController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', listResumes);
router.post('/', createResume);

export default router;
