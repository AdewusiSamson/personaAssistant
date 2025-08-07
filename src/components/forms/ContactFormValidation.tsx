import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  phone: z.string().min(1, 'Phone is required').min(10, 'Phone must be at least 10 digits'),
  address: z.string().min(1, 'Address is required').max(500, 'Address must be less than 500 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;