import { Router } from 'express';
import { ensureAuthenticated } from '../../middlewares/ensure-authenticated.js';
import { ensureRole } from '../../middlewares/ensure-role.js';
import { create, list, remove, show, update, updateStatus } from './pets.controller.js';

export const petsRoutes = Router();

const shelterOnly = [ensureAuthenticated, ensureRole('SHELTER')];

petsRoutes.get('/', list);
petsRoutes.get('/:id', show);
petsRoutes.post('/', shelterOnly, create);
petsRoutes.put('/:id', shelterOnly, update);
petsRoutes.patch('/:id/status', shelterOnly, updateStatus);
petsRoutes.delete('/:id', shelterOnly, remove);
