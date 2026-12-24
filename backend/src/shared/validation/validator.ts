import { ValidationError, type ValidationIssue } from '../errors/validation-error.js';

interface StringRules {
  min?: number;
  max?: number;
  trim?: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class Validator {
  private readonly data: Record<string, unknown>;
  private readonly issues: ValidationIssue[] = [];

  constructor(body: unknown) {
    const isObject = typeof body === 'object' && body !== null && !Array.isArray(body);
    this.data = isObject ? (body as Record<string, unknown>) : {};
  }

  string(field: string, rules: StringRules = {}): string {
    const raw = this.data[field];

    if (typeof raw !== 'string' || raw.trim() === '') {
      this.addIssue(field, 'Campo obrigatório');
      return '';
    }

    const value = rules.trim === false ? raw : raw.trim();

    if (rules.min !== undefined && value.length < rules.min) {
      this.addIssue(field, `Precisa ter pelo menos ${rules.min} caracteres`);
    }

    if (rules.max !== undefined && value.length > rules.max) {
      this.addIssue(field, `Pode ter no máximo ${rules.max} caracteres`);
    }

    return value;
  }

  email(field: string): string {
    const value = this.string(field, { max: 255 }).toLowerCase();

    if (value !== '' && !EMAIL_REGEX.test(value)) {
      this.addIssue(field, 'E-mail inválido');
    }

    return value;
  }

  validate(): void {
    if (this.issues.length > 0) {
      throw new ValidationError(this.issues);
    }
  }

  private addIssue(field: string, message: string): void {
    this.issues.push({ field, message });
  }
}