import { ObjectId } from 'mongodb';

export type AssignmentLevel = 'easy' | 'medium' | 'hard';

export interface IAssignment {
  _id?: ObjectId;
  photoUrl: string;
  title: string;
  description: string;
  marks: number;
  dueDate: Date;
  level: AssignmentLevel;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  totalSubmissions: number;
  averageScore: number;
}

export interface ICreateAssignment {
  photoUrl: string;
  title: string;
  description: string;
  marks: number;
  dueDate: Date;
  level: AssignmentLevel;
}

export interface IUpdateAssignment extends Partial<ICreateAssignment> {}