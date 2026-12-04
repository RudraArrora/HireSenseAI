import app from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDb();
  app.listen(env.port, () => {
    console.log(`HireSense API listening on http://localhost:${env.port}`);
  });
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}
