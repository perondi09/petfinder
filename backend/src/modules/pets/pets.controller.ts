import type { Request, Response } from 'express';
import { getUserId } from '../../shared/http/get-user-id.js';
import * as petsService from './pets.service.js';
import {
  validatePet,
  validatePetFilters,
  validatePetId,
  validatePetStatus,
} from './pets.validators.js';

export async function list(req: Request, res: Response) {
  const filters = validatePetFilters(req.query);
  const result = await petsService.list(filters);
  res.status(200).json(result);
}

export async function show(req: Request, res: Response) {
  const id = validatePetId(req.params);
  const pet = await petsService.getById(id);
  res.status(200).json(pet);
}

export async function create(req: Request, res: Response) {
  const data = validatePet(req.body);
  const pet = await petsService.create(getUserId(req), data);
  res.status(201).json(pet);
}

export async function update(req: Request, res: Response) {
  const id = validatePetId(req.params);
  const data = validatePet(req.body);
  const pet = await petsService.update(id, getUserId(req), data);
  res.status(200).json(pet);
}

export async function updateStatus(req: Request, res: Response) {
  const id = validatePetId(req.params);
  const status = validatePetStatus(req.body);
  const pet = await petsService.updateStatus(id, getUserId(req), status);
  res.status(200).json(pet);
}

export async function remove(req: Request, res: Response) {
  const id = validatePetId(req.params);
  await petsService.remove(id, getUserId(req));
  res.status(204).send();
}
