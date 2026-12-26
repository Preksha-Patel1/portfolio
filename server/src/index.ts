import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectMongoDB, getMongoStatus } from './config/db.js';
import codeforcesRouter from './routes/codeforces.js';
import contactRouter from './routes/contact.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  cors({
    origin: clientOrigin.split(',').map((o) => o.trim()),
    methods: ['GET', 'POST'],
  }),
);
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    mongoConnected: getMongoStatus(),
  });
});

app.use('/api/contact', contactRouter);
app.use('/api/codeforces', codeforcesRouter);

app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Not found' });
});

async function start() {
  await connectMongoDB();
  app.listen(PORT, () => {
    console.info(`[server] Listening on http://localhost:${PORT}`);
  });
}

start();
