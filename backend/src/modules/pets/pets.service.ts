import type { PetStatus } from '../../generated/prisma/enums.js';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../shared/errors/app-error.js';
import type { PetFilters, PetInput } from './pets.validators.js';

const withShelter = { shelter: { select: { id: true, name: true } } } as const;

export async function list({ minAge, maxAge, page, limit, ...exactFilters }: PetFilters) {
  const where = { ...exactFilters, ageMonths: { gte: minAge, lte: maxAge } };

  const [pets, total] = await Promise.all([
    prisma.pet.findMany({
      where,
      include: withShelter,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.pet.count({ where }),
  ]);

  return { pets, page, limit, total };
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

  return prisma.$transaction(async (tx) => {
    const pet = await tx.pet.update({ where: { id }, data: { status }, include: withShelter });

    if (status === 'ADOPTED') {
      await tx.adoptionRequest.updateMany({
        where: { petId: id, status: 'PENDING' },
        data: { status: 'REJECTED' },
      });
    }

    return pet;
  });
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
