import { Router } from 'express';
import { ensureAuthenticated } from '../../middlewares/ensure-authenticated.js';
import { ensureRole } from '../../middlewares/ensure-role.js';
import { create, decide, list } from './adoptions.controller.js';

export const adoptionsRoutes = Router();

adoptionsRoutes.use(ensureAuthenticated);

adoptionsRoutes.get('/', list);
adoptionsRoutes.post('/', ensureRole('ADOPTER'), create);
adoptionsRoutes.patch('/:id/status', ensureRole('SHELTER'), decide);
