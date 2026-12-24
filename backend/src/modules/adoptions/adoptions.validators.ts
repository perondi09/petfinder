import { AdoptionStatus } from '../../generated/prisma/enums.js';
import { Validator } from '../../shared/validation/validator.js';

const AdoptionDecision = {
  APPROVED: AdoptionStatus.APPROVED,
  REJECTED: AdoptionStatus.REJECTED,
} as const;

export type AdoptionDecision = keyof typeof AdoptionDecision;

export interface AdoptionInput {
  petId: number;
  phone: string;
  motivation: string;
}

export interface AdoptionFilters {
  status?: AdoptionStatus;
  page: number;
  limit: number;
}

export function validateAdoption(body: unknown): AdoptionInput {
  const v = new Validator(body);

  const petId = v.id('petId');
  const phone = v.phone('phone');
  const motivation = v.string('motivation', { min: 20, max: 1000 });

  v.validate();

  return { petId, phone, motivation };
}

export function validateAdoptionDecision(body: unknown): AdoptionDecision {
  const v = new Validator(body);
  const status = v.enumValue('status', AdoptionDecision);

  v.validate();

  return status;
}

export function validateAdoptionFilters(query: unknown): AdoptionFilters {
  const v = new Validator(query);

  const filters: AdoptionFilters = {
    page: v.has('page') ? v.int('page', { min: 1, max: 10_000 }) : 1,
    limit: v.has('limit') ? v.int('limit', { min: 1, max: 50 }) : 12,
  };

  if (v.has('status')) filters.status = v.enumValue('status', AdoptionStatus);

  v.validate();

  return filters;
}

export function validateAdoptionId(params: unknown): number {
  const v = new Validator(params);
  const id = v.id('id');

  v.validate();

  return id;
}
