import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';

  if (!token) {
    return res.status(401).json({ error: 'Please log in' });
  }

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { issuer: env.jwtIssuer });
  } catch {
    return res.status(401).json({ error: 'Session expired. Please log in again.' });
  }

  const user = await User.findById(payload.sub).select('-passwordHash');
  if (!user) {
    return res.status(401).json({ error: 'Account not found' });
  }

  req.user = user;
  next();
});
