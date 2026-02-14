import express from 'express';
import { checkAuth } from '../../middlewares/checkAuth';
import { validateRequest } from '../../middlewares/validateRequest';
import { UserRole } from '../user/user.interface';
import { SubmissionController } from './submission.controller';
import { createSubmissionZodSchema, evaluateSubmissionZodSchema } from './submission.validation';

const router = express.Router();

// Protected routes
router.post(
  '/',
  checkAuth(UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN),
  validateRequest(createSubmissionZodSchema),
  SubmissionController.createSubmission
);

router.get(
  '/',
  checkAuth(UserRole.ADMIN, UserRole.TEACHER),
  SubmissionController.getAllSubmissions
);

router.get(
  '/pending',
  checkAuth(UserRole.ADMIN, UserRole.TEACHER),
  SubmissionController.getPendingSubmissions
);

router.patch(
  '/:id/evaluate',
  checkAuth(UserRole.TEACHER, UserRole.ADMIN),
  validateRequest(evaluateSubmissionZodSchema),
  SubmissionController.evaluateSubmission
);

router.get(
  '/user/:email',
  checkAuth(UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN),
  SubmissionController.getUserSubmissions
);

export const SubmissionRoutes = router;