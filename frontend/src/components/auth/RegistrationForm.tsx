// src/components/RegistrationForm.tsx - Client Component
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthFormInputs, AuthSchema } from '@/lib/validation';
import { authService } from '@/services/authService';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// NOTE: We still use AuthFormInputs/AuthSchema for now, but this is the file 
// where you will define and use RegistrationSchema and RegistrationFormInputs
// when you add more fields (e.g., 'name', 'confirmPassword').

export default function RegistrationForm() {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<AuthFormInputs>({
        resolver: zodResolver(AuthSchema), // Will be RegistrationSchema later
    });

    const onSubmit = async (data: AuthFormInputs) => {
        try {
            const response = await authService.register(data);

            // 1. REGISTRATION SUCCESS: Alert user and redirect to login
            alert('Registration successful! Please log in with your new account.');
            router.push('/login');
            return;

        } catch (error: any) {
            const errorMessage = error.response?.data?.message || 'A registration error occurred.';
            alert(`Registration Failed: ${errorMessage}`);
            console.error(error);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-xl w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-indigo-600">Register Account</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            {...register('email')}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                            disabled={isSubmitting}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            {...register('password')}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                            disabled={isSubmitting}
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Creating Account...' : 'Register'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account?
                        <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                            Login here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}