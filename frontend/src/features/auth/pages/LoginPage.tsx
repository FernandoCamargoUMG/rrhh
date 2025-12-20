import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { Button, Input } from '@/shared/components';
import type { ApiError } from '@/shared/types';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});
        setIsLoading(true);

        try {
            await login(formData);
            navigate('/');
        } catch (error) {
            const apiError = error as ApiError;
            if (apiError.errors) {
                // Errores de validación del backend
                const formattedErrors: Record<string, string> = {};
                Object.entries(apiError.errors).forEach(([key, messages]) => {
                    formattedErrors[key] = messages[0];
                });
                setErrors(formattedErrors);
            } else {
                setErrors({ general: apiError.message || 'Error al iniciar sesión' });
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Limpiar error del campo al escribir
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#0a0a0a' }}>
            <div className="w-full max-w-md">
                {/* Logo y título */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold mb-2" style={{ color: '#e5e5e5' }}>
                        Bienvenido
                    </h1>
                    <p style={{ color: '#a3a3a3' }}>
                        Coloca tus credenciales para poder acceder
                    </p>
                </div>

                {/* Card de login */}
                <div className="rounded-2xl p-8 shadow-2xl" style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Error general */}
                        {errors.general && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
                                {errors.general}
                            </div>
                        )}

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                Correo electrónico
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`
                  w-full px-4 py-3 border rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent
                  transition-all duration-200
                  ${errors.email ? 'border-red-500' : ''}
                `}
                                style={{
                                  backgroundColor: '#141414',
                                  color: '#e5e5e5',
                                  borderColor: errors.email ? '#ef4444' : '#2a2a2a'
                                }}
                                placeholder="Ingresa tu correo electrónicos"
                                required
                                disabled={isLoading}
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                Contraseña
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`
                  w-full px-4 py-3 border rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent
                  transition-all duration-200
                  ${errors.password ? 'border-red-500' : ''}
                `}
                                style={{
                                  backgroundColor: '#141414',
                                  color: '#e5e5e5',
                                  borderColor: errors.password ? '#ef4444' : '#2a2a2a'
                                }}
                                placeholder="••••••••"
                                required
                                disabled={isLoading}
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-400">{errors.password}</p>
                            )}
                        </div>

                        {/* Botón submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-card disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Iniciando sesión...
                                </span>
                            ) : (
                                'Iniciar sesión'
                            )}
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <p className="mt-8 text-center text-sm" style={{ color: '#737373' }}>
                    © 2025 Todos los derechos reservados.
                </p>
            </div>
        </div>
    );
}
