import { z } from 'zod'

// Keep client and API validation in sync by sharing this schema.
export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100, 'Name is too long.'),
  email: z.string().trim().email('Please enter a valid email address.').max(254, 'Email is too long.'),
  country: z.string().trim().min(2, 'Please enter your country.').max(80, 'Country is too long.'),
  age: z.string().trim().min(1, 'Please choose an age range.').max(30),
  level: z.string().trim().min(1, 'Please choose a chess level.').max(50),
  preferredTime: z.string().trim().min(2, 'Please share a preferred day or time.').max(200, 'Please shorten your preferred time.'),
  website: z.string().max(0, 'Invalid submission.').optional(),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
