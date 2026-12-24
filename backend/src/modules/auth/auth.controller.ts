import type { Request, Response } from 'express';
import { validateLogin, validateRegister } from './auth.validators.js';
import * as authService from './auth.service.js';
import { AppError } from '../../shared/errors/app-error.js';

export async function register(req: Request, res: Response) {
  const data = validateRegister(req.body);
  const user = await authService.register(data);
  res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const data = validateLogin(req.body);
  const result = await authService.login(data);
  res.status(200).json(result);
}

export async function me(req: Request, res: Response) {
  if (!req.userId) {
    throw new AppError('Não autenticado', 401);
  }

  const user = await authService.getProfile(req.userId);
  res.status(200).json(user);
}