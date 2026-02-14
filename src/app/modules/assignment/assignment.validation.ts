import { z } from 'zod';

export const createAssignmentZodSchema = z.object({
  body: z.object({
    photoUrl: z.string().url('Please provide a valid URL'),
    title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title cannot exceed 100 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters').max(2000, 'Description cannot exceed 2000 characters'),
    marks: z.number().int().min(0, 'Marks cannot be negative').max(100, 'Marks cannot exceed 100'),
    dueDate: z.string().refine(val => new Date(val) > new Date(), {
      message: 'Due date must be in the future',
    }),
    level: z.enum(['easy', 'medium', 'hard']),
  }),
});

export const updateAssignmentZodSchema = z.object({
  body: z.object({
    photoUrl: z.string().url('Please provide a valid URL').optional(),
    title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title cannot exceed 100 characters').optional(),
    description: z.string().min(20, 'Description must be at least 20 characters').max(2000, 'Description cannot exceed 2000 characters').optional(),
    marks: z.number().int().min(0, 'Marks cannot be negative').max(100, 'Marks cannot exceed 100').optional(),
    dueDate: z.string().refine(val => new Date(val) > new Date(), {
      message: 'Due date must be in the future',
    }).optional(),
    level: z.enum(['easy', 'medium', 'hard']).optional(),
  }),
});