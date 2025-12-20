import { useState, useEffect } from 'react';
import { colaboradorRepository, empresaRepository } from '@/core/infrastructure/repositories';
import type { Colaborador, Empresa } from '@/core/domain/entities';

interface ColaboradorConEmpresas extends Colaborador {
    empresas?: Empresa[];
}

export default function AsociacionesPage() {
    const [colaboradores, setColaboradores] = useState<ColaboradorConEmpresas[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setIsLoading(true);
            const colaboradoresData = await colaboradorRepository.getAll();
            
            // Cargar empresas para cada colaborador
            const colaboradoresConEmpresas = await Promise.all(
                colaboradoresData.map(async (colaborador) => {
                    try {
                        const empresas = await colaboradorRepository.getEmpresas(colaborador.id);
                        return { ...colaborador, empresas };
                    } catch (error) {
                        console.error(`Error al cargar empresas para colaborador ${colaborador.id}:`, error);
                        return { ...colaborador, empresas: [] };
                    }
                })
            );

            setColaboradores(colaboradoresConEmpresas);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleRow = (colaboradorId: number) => {
        setExpandedRows((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(colaboradorId)) {
                newSet.delete(colaboradorId);
            } else {
                newSet.add(colaboradorId);
            }
            return newSet;
        });
    };

    const filteredColaboradores = colaboradores.filter((colaborador) => {
        const searchLower = searchTerm.toLowerCase();
        
        // Buscar por nombre del colaborador
        if (colaborador.nombre_completo.toLowerCase().includes(searchLower)) {
            return true;
        }

        // Buscar por nombre de empresa o NIT
        if (colaborador.empresas && colaborador.empresas.length > 0) {
            return colaborador.empresas.some(
                (empresa) =>
                    empresa.nombre_comercial.toLowerCase().includes(searchLower) ||
                    empresa.razon_social.toLowerCase().includes(searchLower) ||
                    empresa.nit.toLowerCase().includes(searchLower)
            );
        }

        return false;
    });

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold" style={{ color: '#e5e5e5' }}>
                    Colaboradores y Empresas
                </h1>
                <p className="mt-1" style={{ color: '#a3a3a3' }}>
                    Detalle de colaboradores y las empresas a las que pertenecen
                </p>
            </div>

            {/* Buscador */}
            <div className="mb-6">
                <div className="relative">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Buscar por nombre del colaborador, empresa o NIT..."
                        className="w-full px-4 py-3 pl-12 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                        style={{
                            backgroundColor: '#141414',
                            color: '#e5e5e5',
                            borderColor: '#2a2a2a',
                        }}
                    />
                    <svg
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
                        style={{ color: '#a3a3a3' }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>
            </div>

            {/* Estadísticas rápidas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div
                    className="rounded-lg p-4"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <p className="text-sm" style={{ color: '#a3a3a3' }}>
                        Total Colaboradores
                    </p>
                    <p className="text-2xl font-bold mt-1" style={{ color: '#0ea5e9' }}>
                        {colaboradores.length}
                    </p>
                </div>
                <div
                    className="rounded-lg p-4"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <p className="text-sm" style={{ color: '#a3a3a3' }}>
                        Con Empresas Asociadas
                    </p>
                    <p className="text-2xl font-bold mt-1" style={{ color: '#10b981' }}>
                        {colaboradores.filter((c) => c.empresas && c.empresas.length > 0).length}
                    </p>
                </div>
                <div
                    className="rounded-lg p-4"
                    style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                >
                    <p className="text-sm" style={{ color: '#a3a3a3' }}>
                        Sin Empresas Asociadas
                    </p>
                    <p className="text-2xl font-bold mt-1" style={{ color: '#f59e0b' }}>
                        {colaboradores.filter((c) => !c.empresas || c.empresas.length === 0).length}
                    </p>
                </div>
            </div>

            {/* Tabla */}
            <div
                className="rounded-xl overflow-hidden"
                style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
            >
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                    </div>
                ) : filteredColaboradores.length === 0 ? (
                    <div className="text-center py-12">
                        <p style={{ color: '#a3a3a3' }}>
                            {searchTerm ? 'No se encontraron resultados' : 'No hay colaboradores registrados'}
                        </p>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead style={{ backgroundColor: '#141414', borderBottom: '1px solid #2a2a2a' }}>
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                    Colaborador
                                </th>
                                <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                    Contacto
                                </th>
                                <th className="px-6 py-3 text-center text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                    Empresas
                                </th>
                                <th className="px-6 py-3 text-center text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                    Acción
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredColaboradores.map((colaborador, index) => (
                                <>
                                    <tr
                                        key={colaborador.id}
                                        style={{
                                            borderBottom: '1px solid #2a2a2a',
                                            backgroundColor: expandedRows.has(colaborador.id) ? '#141414' : 'transparent',
                                        }}
                                    >
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                                    {colaborador.nombre_completo}
                                                </p>
                                                <p className="text-xs mt-1" style={{ color: '#737373' }}>
                                                    {colaborador.edad} años
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm" style={{ color: '#a3a3a3' }}>
                                                    {colaborador.telefono}
                                                </p>
                                                <p className="text-xs mt-1" style={{ color: '#737373' }}>
                                                    {colaborador.email}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium"
                                                style={{
                                                    backgroundColor:
                                                        colaborador.empresas && colaborador.empresas.length > 0
                                                            ? 'rgba(16, 185, 129, 0.1)'
                                                            : 'rgba(245, 158, 11, 0.1)',
                                                    color:
                                                        colaborador.empresas && colaborador.empresas.length > 0
                                                            ? '#10b981'
                                                            : '#f59e0b',
                                                }}
                                            >
                                                {colaborador.empresas?.length || 0}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {colaborador.empresas && colaborador.empresas.length > 0 && (
                                                <button
                                                    onClick={() => toggleRow(colaborador.id)}
                                                    className="p-2 rounded-lg transition-colors"
                                                    style={{ color: '#0ea5e9' }}
                                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#141414')}
                                                    onMouseLeave={(e) =>
                                                        (e.currentTarget.style.backgroundColor = 'transparent')
                                                    }
                                                >
                                                    <svg
                                                        className={`w-5 h-5 transition-transform ${
                                                            expandedRows.has(colaborador.id) ? 'rotate-180' : ''
                                                        }`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 9l-7 7-7-7"
                                                        />
                                                    </svg>
                                                </button>
                                            )}
                                        </td>
                                    </tr>

                                    {/* Fila expandida con empresas */}
                                    {expandedRows.has(colaborador.id) && colaborador.empresas && (
                                        <tr key={`${colaborador.id}-expanded`} style={{ backgroundColor: '#0a0a0a' }}>
                                            <td colSpan={4} className="px-6 py-4">
                                                <div className="space-y-3">
                                                    <p className="text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                                        Empresas Asociadas:
                                                    </p>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        {colaborador.empresas.map((empresa) => (
                                                            <div
                                                                key={empresa.id}
                                                                className="rounded-lg p-4"
                                                                style={{
                                                                    backgroundColor: '#141414',
                                                                    borderWidth: '1px',
                                                                    borderColor: '#2a2a2a',
                                                                }}
                                                            >
                                                                <div className="flex items-start gap-3">
                                                                    <div
                                                                        className="p-2 rounded-lg"
                                                                        style={{ backgroundColor: '#1a1a1a' }}
                                                                    >
                                                                        <svg
                                                                            className="w-5 h-5"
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
                                                                    <div className="flex-1 min-w-0">
                                                                        <p
                                                                            className="text-sm font-medium truncate"
                                                                            style={{ color: '#e5e5e5' }}
                                                                        >
                                                                            {empresa.nombre_comercial}
                                                                        </p>
                                                                        <p
                                                                            className="text-xs mt-1 truncate"
                                                                            style={{ color: '#737373' }}
                                                                        >
                                                                            {empresa.razon_social}
                                                                        </p>
                                                                        <div className="flex items-center gap-4 mt-2">
                                                                            <p
                                                                                className="text-xs"
                                                                                style={{ color: '#a3a3a3' }}
                                                                            >
                                                                                NIT: {empresa.nit}
                                                                            </p>
                                                                            <p
                                                                                className="text-xs"
                                                                                style={{ color: '#a3a3a3' }}
                                                                            >
                                                                                Telefono: {empresa.telefono}
                                                                            </p>
                                                                        </div>
                                                                        <p
                                                                            className="text-xs mt-1 truncate"
                                                                            style={{ color: '#a3a3a3' }}
                                                                        >
                                                                            Email: {empresa.email}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
