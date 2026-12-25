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

export type Role = 'ADOPTER' | 'SHELTER';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export type AdoptionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Adoption {
  id: number;
  phone: string;
  motivation: string;
  status: AdoptionStatus;
  pet: Pick<Pet, 'id' | 'name' | 'photoUrl' | 'status'>;
  adopter: Pick<User, 'id' | 'name' | 'email'>;
}
