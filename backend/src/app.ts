import express from 'express';
import { prisma } from './lib/prisma.js';
import { routes } from './routes.js';
import { errorHandler } from './middlewares/error-handler.js';

const app = express();
app.use(express.json());

app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'ok', database: 'ok' });
  } catch {
    res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.use(routes);

app.use((req, res) => {
  res.status(404).json({ message: `Rota ${req.method} ${req.originalUrl} não encontrada` });
});

app.use(errorHandler); 

export default app;