import 'dotenv/config';

const {
  MONGO_URI,
  JWT_SECRET,
  CLIENT_ORIGIN = 'http://localhost:5173',
  PORT = 5000,
} = process.env;

if (!MONGO_URI || !JWT_SECRET || JWT_SECRET.length < 32) {
  console.error('Set MONGO_URI and a random JWT_SECRET (32+ chars) in backend/.env');
  process.exit(1);
}

export const env = {
  mongoUri: MONGO_URI,
  jwtSecret: JWT_SECRET,
  clientOrigins: CLIENT_ORIGIN.split(',').map((value) => value.trim()),
  port: PORT,
  jwtIssuer: 'hiresense-api',
};
