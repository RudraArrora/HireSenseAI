import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const cleanUser = (user) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
});

export const tokenFor = (user) =>
  jwt.sign({ sub: String(user._id) }, env.jwtSecret, {
    expiresIn: '7d',
    issuer: env.jwtIssuer,
  });
