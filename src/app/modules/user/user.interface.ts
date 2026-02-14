import { ObjectId } from 'mongodb';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface IUser {
  _id?: ObjectId;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  lastLogin?: Date;
}

export const UserRole = {
  STUDENT: 'student' as UserRole,
  TEACHER: 'teacher' as UserRole,
  ADMIN: 'admin' as UserRole,
};