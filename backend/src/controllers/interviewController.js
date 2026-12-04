import { Interview } from '../models/Interview.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { serializeInterview } from '../utils/serializers.js';

export const listInterviews = asyncHandler(async (req, res) => {
  const list = await Interview.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  res.json({ interviews: list.map(serializeInterview) });
});

export const createInterview = asyncHandler(async (req, res) => {
  const { role, overall, duration, summary, transcript, factors } = req.body || {};

  if (
    typeof role !== 'string' ||
    !role.trim() ||
    role.length > 100 ||
    typeof overall !== 'number' ||
    !Number.isFinite(overall) ||
    overall < 0 ||
    overall > 10 ||
    typeof factors !== 'object' ||
    factors === null ||
    Array.isArray(factors) ||
    typeof transcript !== 'string' ||
    transcript.length > 100000
  ) {
    return res.status(400).json({ error: 'Invalid interview report' });
  }

  const record = await Interview.create({
    userId: req.user._id,
    role: role.trim(),
    overall,
    duration: Number.isFinite(duration) && duration >= 0 ? duration : 0,
    summary: String(summary || '').slice(0, 5000),
    transcript,
    factors,
  });

  res.status(201).json({ interview: serializeInterview(record) });
});
