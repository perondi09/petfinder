import type { PetStatus } from '../../generated/prisma/enums.js';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../shared/errors/app-error.js';
import type { PetFilters, PetInput } from './pets.validators.js';

const withShelter = { shelter: { select: { id: true, name: true } } } as const;

export function list({ minAge, maxAge, ...exactFilters }: PetFilters) {
  return prisma.pet.findMany({
    where: { ...exactFilters, ageMonths: { gte: minAge, lte: maxAge } },
    include: withShelter,
    orderBy: { createdAt: 'desc' },
  });
}

export async function getById(id: number) {
  const pet = await prisma.pet.findUnique({ where: { id }, include: withShelter });

  if (!pet) {
    throw new AppError('Pet não encontrado', 404);
  }

  return pet;
}

export function create(shelterId: number, data: PetInput) {
  return prisma.pet.create({ data: { ...data, shelterId }, include: withShelter });
}

export async function update(id: number, shelterId: number, data: PetInput) {
  await ensureOwnership(id, shelterId);
  return prisma.pet.update({ where: { id }, data, include: withShelter });
}

export async function updateStatus(id: number, shelterId: number, status: PetStatus) {
  await ensureOwnership(id, shelterId);
  return prisma.pet.update({ where: { id }, data: { status }, include: withShelter });
}

export async function remove(id: number, shelterId: number) {
  await ensureOwnership(id, shelterId);
  await prisma.pet.delete({ where: { id } });
}

async function ensureOwnership(id: number, shelterId: number) {
  const pet = await getById(id);

  if (pet.shelterId !== shelterId) {
    throw new AppError('Você só pode alterar pets do seu abrigo', 403);
  }
}
