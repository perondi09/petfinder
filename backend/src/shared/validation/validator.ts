import { ValidationError, type ValidationIssue } from '../errors/validation-error.js';

interface StringRules {
  min?: number;
  max?: number;
  trim?: boolean;
}

interface IntRules {
  min: number;
  max: number;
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

  enumValue<T extends string>(field: string, options: Record<string, T>): T {
    const raw = this.data[field];
    const allowed = Object.values(options);
    const value = typeof raw === 'string' ? raw.trim().toUpperCase() : '';

    if (!allowed.includes(value as T)) {
      this.addIssue(field, `Use um destes valores: ${allowed.join(', ')}`);
    }

    return value as T;
  }

  int(field: string, rules: IntRules): number {
    const raw = this.data[field];
    const value = typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : raw;

    if (typeof value !== 'number' || !Number.isInteger(value)) {
      this.addIssue(field, 'Precisa ser um número inteiro');
      return 0;
    }

    if (value < rules.min || value > rules.max) {
      this.addIssue(field, `Precisa estar entre ${rules.min} e ${rules.max}`);
    }

    return value;
  }

  id(field: string): number {
    return this.int(field, { min: 1, max: 2_147_483_647 });
  }

  phone(field: string): string {
    const digits = this.string(field, { max: 20 }).replace(/\D/g, '');

    if (this.has(field) && !/^\d{10,11}$/.test(digits)) {
      this.addIssue(field, 'Telefone inválido, informe DDD e número');
    }

    return digits;
  }

  url(field: string): string {
    const value = this.string(field, { max: 2048 });
    const isHttpUrl = /^https?:\/\//i.test(value) && URL.canParse(value);

    if (value !== '' && !isHttpUrl) {
      this.addIssue(field, 'URL inválida');
    }

    return value;
  }

  has(field: string): boolean {
    const raw = this.data[field];
    return raw !== undefined && raw !== null && raw !== '';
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