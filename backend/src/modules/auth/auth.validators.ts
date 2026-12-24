import { Role } from '../../generated/prisma/enums.js';
import { Validator } from '../../shared/validation/validator.js';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface LoginInput {
  email: string;
  password: string;
}

export function validateRegister(body: unknown): RegisterInput {
  const v = new Validator(body);

  const name = v.string('name', { min: 2, max: 100 });
  const email = v.email('email');
  const password = v.string('password', { min: 8, max: 72, trim: false });
  const role = v.has('role') ? v.enumValue('role', Role) : Role.ADOPTER;

  v.validate();

  return { name, email, password, role };
}

export function validateLogin(body: unknown): LoginInput {
  const v = new Validator(body);

  const email = v.email('email');
  const password = v.string('password', { trim: false });

  v.validate();

  return { email, password };
}