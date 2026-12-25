import type { Request, Response, NextFunction } from 'express';
import type { Role } from '../generated/prisma/enums.js';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../shared/errors/app-error.js';
import { getUserId } from '../shared/http/get-user-id.js';

export function ensureRole(role: Role) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    const user = await prisma.user.findUnique({
      where: { id: getUserId(req) },
      select: { role: true },
    });

    if (!user) {
      throw new AppError('Não autenticado', 401);
    }

    if (user.role !== role) {
      throw new AppError('Acesso não permitido para este perfil', 403);
    }

    next();
  };
}
