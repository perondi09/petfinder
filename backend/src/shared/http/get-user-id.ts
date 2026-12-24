import type { Request } from 'express';
import { AppError } from '../errors/app-error.js';

export function getUserId(req: Request): number {
  if (!req.userId) {
    throw new AppError('Não autenticado', 401);
  }

  return req.userId;
}
