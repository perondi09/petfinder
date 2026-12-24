import type { Prisma, PetStatus } from '../../generated/prisma/client.js';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../shared/errors/app-error.js';
import type { AdoptionDecision, AdoptionFilters, AdoptionInput } from './adoptions.validators.js';

const withDetails = {
  pet: { select: { id: true, name: true, photoUrl: true, status: true } },
  adopter: { select: { id: true, name: true, email: true } },
} as const;

export function create(adopterId: number, data: AdoptionInput) {
  return prisma.$transaction(async (tx) => {
    await lockAvailablePet(tx, data.petId);

    const pending = await tx.adoptionRequest.findFirst({
      where: { adopterId, petId: data.petId, status: 'PENDING' },
      select: { id: true },
    });

    if (pending) {
      throw new AppError('Você já tem uma solicitação pendente para este pet', 409);
    }

    return tx.adoptionRequest.create({
      data: { ...data, adopterId },
      include: withDetails,
    });
  });
}

export async function list(userId: number, { page, limit, ...exactFilters }: AdoptionFilters) {
  const where = {
    ...exactFilters,
    OR: [{ adopterId: userId }, { pet: { shelterId: userId } }],
  };

  const [adoptions, total] = await Promise.all([
    prisma.adoptionRequest.findMany({
      where,
      include: withDetails,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.adoptionRequest.count({ where }),
  ]);

  return { adoptions, page, limit, total };
}

export function decide(id: number, shelterId: number, decision: AdoptionDecision) {
  return prisma.$transaction(async (tx) => {
    const adoption = await tx.adoptionRequest.findFirst({
      where: { id, pet: { shelterId } },
      select: { petId: true, status: true },
    });

    if (!adoption) {
      throw new AppError('Solicitação não encontrada', 404);
    }

    if (adoption.status !== 'PENDING') {
      throw new AppError('Esta solicitação já foi respondida', 409);
    }

    if (decision === 'APPROVED') {
      await lockAvailablePet(tx, adoption.petId);
      await tx.pet.update({ where: { id: adoption.petId }, data: { status: 'IN_PROCESS' } });
    }

    const { count } = await tx.adoptionRequest.updateMany({
      where: { id, status: 'PENDING' },
      data: { status: decision },
    });

    if (count === 0) {
      throw new AppError('Esta solicitação já foi respondida', 409);
    }

    return tx.adoptionRequest.findUniqueOrThrow({ where: { id }, include: withDetails });
  });
}

async function lockAvailablePet(tx: Prisma.TransactionClient, petId: number) {
  const [pet] = await tx.$queryRaw<{ status: PetStatus }[]>`
    SELECT status FROM pets WHERE id = ${petId} FOR UPDATE
  `;

  if (!pet) {
    throw new AppError('Pet não encontrado', 404);
  }

  if (pet.status !== 'AVAILABLE') {
    throw new AppError('Este pet não está disponível para adoção', 409);
  }
}
