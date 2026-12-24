import type { Request, Response, NextFunction } from 'express';
import { Prisma } from '../generated/prisma/client.js';
import { AppError } from '../shared/errors/app-error.js';
import { ValidationError } from '../shared/errors/validation-error.js';

function toAppError(err: unknown): AppError | null {
  if (err instanceof AppError) return err;

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') return new AppError('Registro já existe', 409);
    if (err.code === 'P2025') return new AppError('Registro não encontrado', 404);
  }

  if (err instanceof Error && 'status' in err && typeof err.status === 'number') {
    if (err.status >= 400 && err.status < 500) {
      return new AppError('Requisição inválida', err.status);
    }
  }

  return null;
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  const appError = toAppError(err);

  if (!appError) {
    console.error(err);
    res.status(500).json({ message: 'Erro interno do servidor' });
    return;
  }

  res.status(appError.statusCode).json({
    message: appError.message,
    ...(appError instanceof ValidationError && { issues: appError.issues }),
  });
}