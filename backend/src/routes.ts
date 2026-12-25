import { Router } from 'express';
import { adoptionsRoutes } from './modules/adoptions/adoptions.routes.js';
import { authRoutes } from './modules/auth/auth.routes.js';
import { petsRoutes } from './modules/pets/pets.routes.js';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/pets', petsRoutes);
routes.use('/adoptions', adoptionsRoutes);