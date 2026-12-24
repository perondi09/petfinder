import type { Request, Response } from 'express';
import { getUserId } from '../../shared/http/get-user-id.js';
import * as adoptionsService from './adoptions.service.js';
import {
  validateAdoption,
  validateAdoptionDecision,
  validateAdoptionFilters,
  validateAdoptionId,
} from './adoptions.validators.js';

export async function create(req: Request, res: Response) {
  const data = validateAdoption(req.body);
  const adoption = await adoptionsService.create(getUserId(req), data);
  res.status(201).json(adoption);
}

export async function list(req: Request, res: Response) {
  const filters = validateAdoptionFilters(req.query);
  const result = await adoptionsService.list(getUserId(req), filters);
  res.status(200).json(result);
}

export async function decide(req: Request, res: Response) {
  const id = validateAdoptionId(req.params);
  const decision = validateAdoptionDecision(req.body);
  const adoption = await adoptionsService.decide(id, getUserId(req), decision);
  res.status(200).json(adoption);
}
