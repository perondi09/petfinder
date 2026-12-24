export type Species = 'DOG' | 'CAT' | 'OTHER';
export type PetSize = 'SMALL' | 'MEDIUM' | 'LARGE';
export type PetStatus = 'AVAILABLE' | 'IN_PROCESS' | 'ADOPTED';

export interface Pet {
  id: number;
  name: string;
  species: Species;
  ageMonths: number;
  size: PetSize;
  description: string;
  photoUrl: string | null;
  status: PetStatus;
  shelter: { id: number; name: string };
}
