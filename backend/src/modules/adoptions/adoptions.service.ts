import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../shared/errors/app-error.js';
import type { AdoptionDecision, AdoptionInput } from './adoptions.validators.js';

const withDetails = {
  pet: { select: { id: true, name: true, photoUrl: true, status: true } },
  adopter: { select: { id: true, name: true, email: true } },
} as const;

export async function create(adopterId: number, data: AdoptionInput) {
  const pet = await prisma.pet.findUnique({ where: { id: data.petId } });

  if (!pet) {
    throw new AppError('Pet não encontrado', 404);
  }

  if (pet.status !== 'AVAILABLE') {
    throw new AppError('Este pet não está disponível para adoção', 409);
  }

  const pending = await prisma.adoptionRequest.findFirst({
    where: { adopterId, petId: data.petId, status: 'PENDING' },
  });

  if (pending) {
    throw new AppError('Você já tem uma solicitação pendente para este pet', 409);
  }

  return prisma.adoptionRequest.create({ data: { ...data, adopterId }, include: withDetails });
}

export function list(userId: number) {
  return prisma.adoptionRequest.findMany({
    where: { OR: [{ adopterId: userId }, { pet: { shelterId: userId } }] },
    include: withDetails,
    orderBy: { createdAt: 'desc' },
  });
}

export async function decide(id: number, shelterId: number, status: AdoptionDecision) {
  const adoption = await prisma.adoptionRequest.findFirst({
    where: { id, pet: { shelterId } },
    include: { pet: true },
  });

  if (!adoption) {
    throw new AppError('Solicitação não encontrada', 404);
  }

  if (adoption.status !== 'PENDING') {
    throw new AppError('Esta solicitação já foi respondida', 409);
  }

  if (status === 'APPROVED' && adoption.pet.status !== 'AVAILABLE') {
    throw new AppError('Este pet não está disponível para adoção', 409);
  }

  const petStatus = status === 'APPROVED' ? 'IN_PROCESS' : adoption.pet.status;

  return prisma.adoptionRequest.update({
    where: { id },
    data: { status, pet: { update: { status: petStatus } } },
    include: withDetails,
  });
}
