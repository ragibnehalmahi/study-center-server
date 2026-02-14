import { z } from 'zod';

export const loginZodSchema = z.object({
  body: z.object({
    email: z.string().email('Please provide a valid email'),
  }),
});