import { AppError } from './app-error.js';

export interface ValidationIssue {
  field: string;
  message: string;
}

export class ValidationError extends AppError {
  readonly issues: ValidationIssue[];

  constructor(issues: ValidationIssue[]) {
    super('Dados inválidos', 400);
    this.name = 'ValidationError';
    this.issues = issues;
  }
}