import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    colaboradorRepository,
    empresaRepository,
    paisRepository,
    departamentoRepository,
    municipioRepository,
} from '@/core/infrastructure/repositories';
import { useAuth } from '@/app/providers/AuthProvider';

export default function DashboardPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        colaboradores: 0,
        empresas: 0,
        paises: 0,
        departamentos: 0,
        municipios: 0,
        colaboradoresConEmpresas: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            setIsLoading(true);
            const [colaboradores, empresas, paises, departamentos, municipios] = await Promise.all([
                colaboradorRepository.getAll(),
                empresaRepository.getAll(),
                paisRepository.getAll(),
                departamentoRepository.getAll(),
                municipioRepository.getAll(),
            ]);

            // Calcular colaboradores con empresas
            let colaboradoresConEmpresas = 0;
            for (const colaborador of colaboradores) {
                try {
                    const empresasColaborador = await colaboradorRepository.getEmpresas(colaborador.id);
                    if (empresasColaborador.length > 0) {
                        colaboradoresConEmpresas++;
                    }
                } catch (error) {
                    console.error(`Error al cargar empresas del colaborador ${colaborador.id}:`, error);
                }
            }

            setStats({
                colaboradores: colaboradores.length,
                empresas: empresas.length,
                paises: paises.length,
                departamentos: departamentos.length,
                municipios: municipios.length,
                colaboradoresConEmpresas,
            });
        } catch (error) {
            console.error('Error al cargar estadísticas:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const quickLinks = [
        {
            name: 'Acceso Rápido a Colaboradores',
            path: '/colaboradores',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                </svg>
            ),
            color: '#0ea5e9',
            description: 'Crear y editar colaboradores',
        },
        {
            name: 'Acceso Rápido a Empresas',
            path: '/empresas',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                </svg>
            ),
            color: '#10b981',
            description: 'Administrar empresas',
        },
        {
            name: 'Acceso Rápido a Asociaciones',
            path: '/asociaciones',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
            ),
            color: '#f59e0b',
            description: 'Colaboradores y empresas',
        },
        {
            name: 'Acceso Rápido a Ubicaciones',
            path: '/paises',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            ),
            color: '#8b5cf6',
            description: 'Países, departamentos y municipios',
        },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold" style={{ color: '#e5e5e5' }}>
                    Vista General
                </h1>
                <p className="mt-2 text-lg" style={{ color: '#a3a3a3' }}>
                    Bienvenido, <span style={{ color: '#0ea5e9' }}>{user?.name || 'Usuario'}</span>
                </p>
            </div>

            {/* Estadísticas Principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Colaboradores */}
                <div
                    className="rounded-xl p-6 relative overflow-hidden"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-medium mb-2" style={{ color: '#a3a3a3' }}>
                                Total Colaboradores
                            </p>
                            {isLoading ? (
                                <div className="animate-pulse h-10 w-16 bg-gray-700 rounded"></div>
                            ) : (
                                <p className="text-4xl font-bold" style={{ color: '#0ea5e9' }}>
                                    {stats.colaboradores}
                                </p>
                            )}
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ backgroundColor: 'rgba(14, 165, 233, 0.1)' }}
                        >
                            <svg
                                className="w-8 h-8"
                                style={{ color: '#0ea5e9' }}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                            </svg>
                        </div>
                    </div>
                    {!isLoading && (
                        <p className="text-xs mt-3" style={{ color: '#737373' }}>
                            {stats.colaboradoresConEmpresas} con empresas asociadas
                        </p>
                    )}
                </div>

                {/* Empresas */}
                <div
                    className="rounded-xl p-6 relative overflow-hidden"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-medium mb-2" style={{ color: '#a3a3a3' }}>
                                Total Empresas
                            </p>
                            {isLoading ? (
                                <div className="animate-pulse h-10 w-16 bg-gray-700 rounded"></div>
                            ) : (
                                <p className="text-4xl font-bold" style={{ color: '#10b981' }}>
                                    {stats.empresas}
                                </p>
                            )}
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                        >
                            <svg
                                className="w-8 h-8"
                                style={{ color: '#10b981' }}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                />
                            </svg>
                        </div>
                    </div>
                    {!isLoading && (
                        <p className="text-xs mt-3" style={{ color: '#737373' }}>
                            Empresas registradas
                        </p>
                    )}
                </div>

                {/* Países */}
                <div
                    className="rounded-xl p-6 relative overflow-hidden"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-medium mb-2" style={{ color: '#a3a3a3' }}>
                                Países
                            </p>
                            {isLoading ? (
                                <div className="animate-pulse h-10 w-16 bg-gray-700 rounded"></div>
                            ) : (
                                <p className="text-4xl font-bold" style={{ color: '#f59e0b' }}>
                                    {stats.paises}
                                </p>
                            )}
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}
                        >
                            <svg
                                className="w-8 h-8"
                                style={{ color: '#f59e0b' }}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </div>
                    {!isLoading && (
                        <p className="text-xs mt-3" style={{ color: '#737373' }}>
                            {stats.departamentos} departamentos
                        </p>
                    )}
                </div>

                {/* Municipios */}
                <div
                    className="rounded-xl p-6 relative overflow-hidden"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-medium mb-2" style={{ color: '#a3a3a3' }}>
                                Municipios
                            </p>
                            {isLoading ? (
                                <div className="animate-pulse h-10 w-16 bg-gray-700 rounded"></div>
                            ) : (
                                <p className="text-4xl font-bold" style={{ color: '#8b5cf6' }}>
                                    {stats.municipios}
                                </p>
                            )}
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }}
                        >
                            <svg
                                className="w-8 h-8"
                                style={{ color: '#8b5cf6' }}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                            </svg>
                        </div>
                    </div>
                    {!isLoading && (
                        <p className="text-xs mt-3" style={{ color: '#737373' }}>
                            Ubicaciones registradas
                        </p>
                    )}
                </div>
            </div>

            {/* Accesos Rápidos */}
            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4" style={{ color: '#e5e5e5' }}>
                    Accesos Rápidos
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="group rounded-xl p-6 transition-all duration-200 hover:scale-105"
                            style={{
                                backgroundColor: '#1a1a1a',
                                borderWidth: '1px',
                                borderColor: '#2a2a2a',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = link.color;
                                e.currentTarget.style.backgroundColor = '#141414';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#2a2a2a';
                                e.currentTarget.style.backgroundColor = '#1a1a1a';
                            }}
                        >
                            <div className="flex items-start gap-4">
                                <div
                                    className="p-3 rounded-lg transition-colors"
                                    style={{
                                        backgroundColor: `${link.color}10`,
                                        color: link.color,
                                    }}
                                >
                                    {link.icon}
                                </div>
                                <div className="flex-1">
                                    <h3
                                        className="font-semibold mb-1 transition-colors"
                                        style={{ color: '#e5e5e5' }}
                                    >
                                        {link.name}
                                    </h3>
                                    <p className="text-sm" style={{ color: '#737373' }}>
                                        {link.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Banner informativo */}
            <div
                className="rounded-xl p-6"
                style={{
                    backgroundColor: '#1a1a1a',
                    borderWidth: '1px',
                    borderColor: '#2a2a2a',
                }}
            >
                <div className="flex items-start gap-4">
                    <div
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: 'rgba(14, 165, 233, 0.1)' }}
                    >
                        <svg
                            className="w-6 h-6"
                            style={{ color: '#0ea5e9' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2" style={{ color: '#e5e5e5' }}>
                            Bienvenido
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#a3a3a3' }}>
                            Los accesos rápidos te permiten navegar rápidamente a las secciones más importantes
                            del sistema. Haz clic en cualquiera de ellos para comenzar a gestionar tus
                            colaboradores, empresas y ubicaciones.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
