// src/components/AuthForm.tsx - Client Component
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthFormInputs, AuthSchema } from '@/lib/validation';
import { authService } from '@/services/authService';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface AuthFormProps {
    type: 'login' | 'register';
}

export default function AuthForm({ type }: AuthFormProps) {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AuthFormInputs>({
        resolver: zodResolver(AuthSchema),
    });

    const onSubmit = async (data: AuthFormInputs) => {
        try {
            const authPromise = type === 'login'
                ? authService.login(data)
                : authService.register(data); // <-- Registration call

            const response = await authPromise;

            // ----------------------------------------------------
            // --- CRITICAL REDIRECTION LOGIC CHANGE HERE ---
            // ----------------------------------------------------
            if (type === 'register') {
                // 1. Alert the user (Optional: good UX for confirmation)
                alert('Registration successful! Please log in with your new account.');

                // 2. Redirect to the login page
                router.push('/login');

                // 3. EXIT the function immediately after redirect
                return;
            }

            // If the type is 'login', proceed to save the token and go to the dashboard

            // 1. Save the received JWT token
            authService.saveToken(response.accessToken);

            // 2. Redirect to a protected page (or dashboard) after success
            router.push('/dashboard');

        } catch (error: any) {
            alert(`Authentication Failed: ${error.message || 'Check credentials.'}`);
            console.error(error);
        }
    };

    const isLogin = type === 'login';

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-xl w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
                    {isLogin ? 'Sign In' : 'Register Account'}
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                        {isSubmitting ? 'Processing...' : isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <Link href={isLogin ? '/register' : '/login'} className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                            {isLogin ? 'Register here' : 'Login here'}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}