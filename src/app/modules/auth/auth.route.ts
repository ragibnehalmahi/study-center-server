import express from 'express';
import { validateRequest } from '../../middlewares/validateRequest';
import { AuthController } from './auth.controller';
import { loginZodSchema } from './auth.validation';

const router = express.Router();

router.post(
  '/login',
  validateRequest(loginZodSchema),
  AuthController.login
);

export const AuthRoutes = router;