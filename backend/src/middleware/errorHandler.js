import mongoose from 'mongoose';

export function errorHandler(err, req, res, next) {
  if (err?.code === 11000) {
    return res.status(409).json({ error: 'Account already exists' });
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ error: 'Invalid data' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request too large' });
  }

  console.error(err);
  res.status(500).json({ error: 'Unexpected server error' });
}
