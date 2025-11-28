"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login, loading, error } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await login({ email, password });
            // Redirect is handled by the hook
        } catch (err) {
            // Error is handled by the hook
        }
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f5f5f5'
        }}>
            <div style={{
                backgroundColor: '#fff',
                padding: '3rem',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                width: '100%',
                maxWidth: '400px',
                textAlign: 'center'
            }}>
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <div style={{
                        backgroundColor: '#f0f0f0',
                        padding: '1rem',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Lock size={24} color="#333" />
                    </div>
                </div>

                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Acesso Restrito</h1>
                <p style={{ color: '#666', marginBottom: '2rem', fontSize: '0.9rem' }}>Penina Semijoias Backoffice</p>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                    />

                    {error && <p style={{ color: 'red', fontSize: '0.85rem' }}>{error?.message || 'Erro ao fazer login'}</p>}

                    <button type="submit" disabled={loading} style={{
                        padding: '0.8rem',
                        backgroundColor: loading ? '#ccc' : 'var(--foreground)',
                        color: 'var(--background)',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        fontWeight: 500,
                        marginTop: '1rem'
                    }}>
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}
