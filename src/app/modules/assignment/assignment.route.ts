import express from 'express';
import { checkAuth } from '../../middlewares/checkAuth';
import { validateRequest } from '../../middlewares/validateRequest';
import { UserRole } from '../user/user.interface';  
import { AssignmentController } from './assignment.controller';
import { createAssignmentZodSchema, updateAssignmentZodSchema } from './assignment.validation';

const router = express.Router();

// Public routes
router.get('/', AssignmentController.getAllAssignments);
router.get('/stats', AssignmentController.getAssignmentStats);
router.get('/:id', AssignmentController.getSingleAssignment);

// Protected routes
router.post(
  '/',
  checkAuth(UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN),
  validateRequest(createAssignmentZodSchema),
  AssignmentController.createAssignment
);

router.patch(
  '/:id',
  checkAuth(UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN),
  validateRequest(updateAssignmentZodSchema),
  AssignmentController.updateAssignment
);

router.delete(
  '/:id',
  checkAuth(UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN),
  AssignmentController.deleteAssignment
);

export const AssignmentRoutes = router;