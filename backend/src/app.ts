import express from 'express';
import { prisma } from './lib/prisma.js';
import { routes } from './routes.js';
import { errorHandler } from './middlewares/error-handler.js';

const app = express();
app.use(express.json());

app.get('/health', async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.status(200).json({ status: 'ok', database: 'ok' });
});

app.use(routes);

app.use(errorHandler); 

export default app;