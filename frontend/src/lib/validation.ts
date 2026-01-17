// src/lib/validation.ts
import { z } from 'zod';

export const AuthSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

// The registration schema is just the login schema for now, 
// but you might add 'name' or 'confirmPassword' later.
export const RegistrationSchema = AuthSchema;

export type AuthFormInputs = z.infer<typeof AuthSchema>;