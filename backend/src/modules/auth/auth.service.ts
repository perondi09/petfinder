import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';
import { AppError } from '../../shared/errors/app-error.js';
import type { LoginInput, RegisterInput } from './auth.validators.js';

const SALT_ROUNDS = 10;

const publicUserFields = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
} as const;

export async function register({ name, email, password, role }: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    throw new AppError('E-mail já cadastrado', 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  return prisma.user.create({
    data: { name, email, passwordHash, role },
    select: publicUserFields,
  });
}

export async function login({ email, password }: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new AppError('E-mail ou senha inválidos', 401);
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    throw new AppError('E-mail ou senha inválidos', 401);
  }

  const token = jwt.sign({}, env.JWT_SECRET, {
    subject: String(user.id),
    expiresIn: env.JWT_EXPIRES_IN as NonNullable<SignOptions['expiresIn']>,
  });

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  };
}

export async function getProfile(userId: number) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserFields,
  });

  if (!user) {
    throw new AppError('Usuário não encontrado', 404);
  }

  return user;
}