import { Resume } from '../models/Resume.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listResumes = asyncHandler(async (req, res) => {
  const list = await Resume.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();

  res.json({ resumes: list });
});

export const createResume = asyncHandler(async (req, res) => {
  const { role, fileName, analysis } = req.body || {};

  if (
    typeof role !== 'string' ||
    !role.trim() ||
    role.length > 100 ||
    !analysis ||
    typeof analysis !== 'object' ||
    Array.isArray(analysis)
  ) {
    return res.status(400).json({ error: 'Invalid resume analysis' });
  }

  const record = await Resume.create({
    userId: req.user._id,
    role: role.trim(),
    fileName: String(fileName || '').slice(0, 255),
    analysis,
  });

  res.status(201).json({ resumeId: String(record._id) });
});
