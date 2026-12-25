import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../shared/errors/app-error.js';

declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export function ensureAuthenticated(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    throw new AppError('Token não informado', 401);
  }

  const token = header.slice('Bearer '.length);

  let userId: number;

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);

    if (typeof payload === 'string' || !payload.sub) {
      throw new Error('Payload inválido');
    }

    userId = Number(payload.sub);
  } catch {
    throw new AppError('Token inválido ou expirado', 401);
  }

  req.userId = userId;
  next();
}