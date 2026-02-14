import express from 'express';
import { checkAuth } from '../../middlewares/checkAuth';
import { UserRole } from './user.interface';
import { UserController } from './user.controller';

const router = express.Router();

// All user routes are protected and require authentication
router.get('/', checkAuth(UserRole.ADMIN), UserController.getAllUsers);
router.get('/:email', checkAuth(UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT), UserController.getSingleUser);
router.patch('/:email/role', checkAuth(UserRole.ADMIN), UserController.updateUserRole);
router.delete('/:email', checkAuth(UserRole.ADMIN), UserController.deleteUser);

export const UserRoutes = router;