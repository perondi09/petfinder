import { PetSize, PetStatus, Species } from '../../generated/prisma/enums.js';
import { Validator } from '../../shared/validation/validator.js';

const MAX_AGE_MONTHS = 400;
const MAX_INT = 2_147_483_647;

export interface PetInput {
  name: string;
  species: Species;
  ageMonths: number;
  size: PetSize;
  description: string;
  photoUrl: string | null;
}

export interface PetFilters {
  species?: Species;
  size?: PetSize;
  status?: PetStatus;
  minAge: number;
  maxAge: number;
  page: number;
  limit: number;
}

export function validatePet(body: unknown): PetInput {
  const v = new Validator(body);

  const name = v.string('name', { min: 2, max: 60 });
  const species = v.enumValue('species', Species);
  const ageMonths = v.int('ageMonths', { min: 0, max: MAX_AGE_MONTHS });
  const size = v.enumValue('size', PetSize);
  const description = v.string('description', { min: 10, max: 2000 });
  const photoUrl = v.has('photoUrl') ? v.url('photoUrl') : null;

  v.validate();

  return { name, species, ageMonths, size, description, photoUrl };
}

export function validatePetStatus(body: unknown): PetStatus {
  const v = new Validator(body);
  const status = v.enumValue('status', PetStatus);

  v.validate();

  return status;
}

export function validatePetFilters(query: unknown): PetFilters {
  const v = new Validator(query);
  const age = { min: 0, max: MAX_AGE_MONTHS };

  const filters: PetFilters = {
    minAge: v.has('minAge') ? v.int('minAge', age) : 0,
    maxAge: v.has('maxAge') ? v.int('maxAge', age) : MAX_AGE_MONTHS,
    page: v.has('page') ? v.int('page', { min: 1, max: 10_000 }) : 1,
    limit: v.has('limit') ? v.int('limit', { min: 1, max: 50 }) : 12,
  };

  if (v.has('species')) filters.species = v.enumValue('species', Species);
  if (v.has('size')) filters.size = v.enumValue('size', PetSize);
  if (v.has('status')) filters.status = v.enumValue('status', PetStatus);

  v.validate();

  return filters;
}

export function validatePetId(params: unknown): number {
  const v = new Validator(params);
  const id = v.int('id', { min: 1, max: MAX_INT });

  v.validate();

  return id;
}
