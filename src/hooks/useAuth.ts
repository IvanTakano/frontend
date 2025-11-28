import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface User {
    id: string;
    email: string;
    name: string;
    role: string;
}

export interface AuthResponse {
    success: boolean;
    token: string;
    user: User;
}

export function useAuth() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const router = useRouter();

    const login = async (credentials: LoginCredentials) => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Credenciais inválidas');
                }
                throw new Error('Erro ao fazer login');
            }

            const data: AuthResponse = await response.json();

            // Store token in localStorage
            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            // Redirect to dashboard
            router.push('/backoffice/dashboard');

            return data;
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Unknown error'));
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        router.push('/backoffice/login');
    };

    const getUser = (): User | null => {
        if (typeof window === 'undefined') return null;
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    };

    const getToken = (): string | null => {
        if (typeof window === 'undefined') return null;
        return localStorage.getItem('auth_token');
    };

    const isAuthenticated = (): boolean => {
        return !!getToken();
    };

    return {
        login,
        logout,
        getUser,
        getToken,
        isAuthenticated,
        loading,
        error,
    };
}
