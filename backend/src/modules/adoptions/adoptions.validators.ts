import { Validator } from '../../shared/validation/validator.js';

const AdoptionDecision = { APPROVED: 'APPROVED', REJECTED: 'REJECTED' } as const;

export type AdoptionDecision = keyof typeof AdoptionDecision;

export interface AdoptionInput {
  petId: number;
  phone: string;
  motivation: string;
}

export function validateAdoption(body: unknown): AdoptionInput {
  const v = new Validator(body);

  const petId = v.id('petId');
  const phone = v.string('phone', { min: 10, max: 20 });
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

export function validateAdoptionId(params: unknown): number {
  const v = new Validator(params);
  const id = v.id('id');

  v.validate();

  return id;
}
