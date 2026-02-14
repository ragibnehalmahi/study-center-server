import { z } from 'zod';

export const createSubmissionZodSchema = z.object({
  body: z.object({
    assignmentId: z.string(),
    pdfLink: z.string().url('Please provide a valid URL'),
    quickNote: z.string().optional(),
  }),
});

export const evaluateSubmissionZodSchema = z.object({
  body: z.object({
    obtainedMarks: z.number().int().min(0, 'Marks cannot be negative').max(100, 'Marks cannot exceed 100'),
    feedback: z.string().min(5, 'Feedback must be at least 5 characters'),
  }),
});