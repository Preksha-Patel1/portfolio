import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120, 'Name is too long.'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  message: z
    .string()
    .trim()
    .min(10, 'Please include at least 10 characters.')
    .max(3000, 'Message is too long (max 3000 characters).'),
  website: z.string().max(0).optional(), // honeypot field
});

export type ContactFormValues = z.infer<typeof contactSchema>;
