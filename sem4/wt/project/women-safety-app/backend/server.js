/**
 * Women Safety API — Express simulation backend (in-memory only).
 * Run: npm run dev (Nodemon) or npm start
 */
import express from 'express';
import cors from 'cors';
import { seedSampleData } from './utils/store.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import sosRoutes from './routes/sosRoutes.js';
import locationRoutes from './routes/locationRoutes.js';
import contactsRoutes from './routes/contactsRoutes.js';
import reportsRoutes from './routes/reportsRoutes.js';
import fakeCallRoutes from './routes/fakeCallRoutes.js';

const PORT = process.env.PORT || 5000;
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

seedSampleData();

app.get('/', (_req, res) => {
  res.type('text/plain').send('Women Safety API Running');
});

app.use('/api/auth', authRoutes);
app.use('/api/sos', sosRoutes);
app.use('/api/location', locationRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/fake-call', fakeCallRoutes);

app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Women Safety API → http://localhost:${PORT}`);
  console.log(`Try: GET http://localhost:${PORT}/`);
  console.log(`Demo login: demo@example.com / demo123`);
});
