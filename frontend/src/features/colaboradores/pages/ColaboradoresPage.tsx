import { useState, useEffect } from 'react';
import { colaboradorRepository, empresaRepository } from '@/core/infrastructure/repositories';
import type { Colaborador, Empresa, CreateColaboradorDto } from '@/core/domain/entities';
import type { ApiError } from '@/shared/types';
import { Alert } from '@/shared/components';

export default function ColaboradoresPage() {
    const [colaboradores, setColaboradores] = useState<Colaborador[]>([]);
    const [empresas, setEmpresas] = useState<Empresa[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEmpresasModalOpen, setIsEmpresasModalOpen] = useState(false);
    const [editingColaborador, setEditingColaborador] = useState<Colaborador | null>(null);
    const [selectedColaborador, setSelectedColaborador] = useState<Colaborador | null>(null);
    const [selectedEmpresaIds, setSelectedEmpresaIds] = useState<number[]>([]);
    const [formData, setFormData] = useState<CreateColaboradorDto>({
        nombre_completo: '',
        edad: 18,
        telefono: '',
        email: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);
    const [alert, setAlert] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        type: 'info' | 'warning' | 'error' | 'success';
        onConfirm: () => void;
        onCancel?: () => void;
    }>({ isOpen: false, title: '', message: '', type: 'info', onConfirm: () => {} });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setIsLoading(true);
            const [colaboradoresData, empresasData] = await Promise.all([
                colaboradorRepository.getAll(),
                empresaRepository.getAll(),
            ]);
            setColaboradores(colaboradoresData);
            setEmpresas(empresasData);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = (colaborador?: Colaborador) => {
        if (colaborador) {
            setEditingColaborador(colaborador);
            setFormData({
                nombre_completo: colaborador.nombre_completo,
                edad: colaborador.edad,
                telefono: colaborador.telefono,
                email: colaborador.email,
            });
        } else {
            setEditingColaborador(null);
            setFormData({
                nombre_completo: '',
                edad: 18,
                telefono: '',
                email: '',
            });
        }
        setErrors({});
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingColaborador(null);
        setFormData({
            nombre_completo: '',
            edad: 18,
            telefono: '',
            email: '',
        });
        setErrors({});
    };

    const handleOpenEmpresasModal = async (colaborador: Colaborador) => {
        setSelectedColaborador(colaborador);
        try {
            const colaboradorEmpresas = await colaboradorRepository.getEmpresas(colaborador.id);
            setSelectedEmpresaIds(colaboradorEmpresas.map((e) => e.id));
        } catch (error) {
            console.error('Error al cargar empresas del colaborador:', error);
            setSelectedEmpresaIds([]);
        }
        setIsEmpresasModalOpen(true);
    };

    const handleCloseEmpresasModal = () => {
        setIsEmpresasModalOpen(false);
        setSelectedColaborador(null);
        setSelectedEmpresaIds([]);
    };

    const handleToggleEmpresa = (empresaId: number) => {
        setSelectedEmpresaIds((prev) =>
            prev.includes(empresaId) ? prev.filter((id) => id !== empresaId) : [...prev, empresaId]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        // Validaciones
        if (!formData.nombre_completo || formData.nombre_completo.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa el nombre completo',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        if (!formData.edad || formData.edad < 18 || formData.edad > 100) {
            setAlert({
                isOpen: true,
                title: 'Edad inválida',
                message: 'La edad debe estar entre 18 y 100 años',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        if (!formData.telefono || formData.telefono.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa el teléfono',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        if (!formData.email || formData.email.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa el email',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setAlert({
                isOpen: true,
                title: 'Email inválido',
                message: 'Por favor, ingresa un email válido (ejemplo: correo@dominio.com)',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        setIsSaving(true);

        try {
            if (editingColaborador) {
                await colaboradorRepository.update(editingColaborador.id, formData);
            } else {
                await colaboradorRepository.create(formData);
            }
            await loadData();
            handleCloseModal();
        } catch (error) {
            const apiError = error as ApiError;
            if (apiError.errors) {
                const formattedErrors: Record<string, string> = {};
                Object.entries(apiError.errors).forEach(([key, messages]) => {
                    formattedErrors[key] = messages[0];
                });
                setErrors(formattedErrors);
            } else {
                setErrors({ general: apiError.message || 'Error al guardar el colaborador' });
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveEmpresas = async () => {
        if (!selectedColaborador) return;

        setIsSaving(true);
        try {
            await colaboradorRepository.asociarEmpresas(selectedColaborador.id, {
                empresa_ids: selectedEmpresaIds,
            });
            await loadData();
            handleCloseEmpresasModal();
            setAlert({
                isOpen: true,
                title: 'Éxito',
                message: 'Empresas asociadas correctamente',
                type: 'success',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
        } catch (error) {
            const apiError = error as ApiError;
            setAlert({
                isOpen: true,
                title: 'Error',
                message: apiError.message || 'Error al asociar empresas',
                type: 'error',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        setAlert({
            isOpen: true,
            title: '¿Confirmar eliminación?',
            message: '¿Estás seguro de eliminar este colaborador? Esta acción no se puede deshacer.',
            type: 'error',
            onConfirm: async () => {
                setAlert({ ...alert, isOpen: false });
                try {
                    await colaboradorRepository.delete(id);
                    await loadData();
                } catch (error) {
                    const apiError = error as ApiError;
                    setAlert({
                        isOpen: true,
                        title: 'Error',
                        message: apiError.message || 'Error al eliminar el colaborador',
                        type: 'error',
                        onConfirm: () => setAlert({ ...alert, isOpen: false }),
                    });
                }
            },
            onCancel: () => setAlert({ ...alert, isOpen: false }),
        });
    };

    return (
        <div className="px-4 sm:px-0">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#e5e5e5' }}>
                        Colaboradores
                    </h1>
                    <p className="mt-1 text-sm sm:text-base" style={{ color: '#a3a3a3' }}>
                        Gestión de colaboradores y sus empresas
                    </p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors whitespace-nowrap"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="hidden sm:inline">Agregar Colaborador</span>
                    <span className="sm:hidden">Agregar</span>
                </button>
            </div>

            {/* Tabla - Desktop / Cards - Mobile */}
            <div
                className="rounded-xl overflow-hidden"
                style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
            >
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                    </div>
                ) : colaboradores.length === 0 ? (
                    <div className="text-center py-12">
                        <p style={{ color: '#a3a3a3' }}>No hay colaboradores registrados</p>
                    </div>
                ) : (
                    <>
                        {/* Vista Desktop - Tabla */}
                        <div className="hidden lg:block overflow-x-auto">
                            <table className="w-full">
                                <thead style={{ backgroundColor: '#141414', borderBottom: '1px solid #2a2a2a' }}>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Nombre Completo
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Edad
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Teléfono
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Email
                                        </th>
                                        <th className="px-6 py-3 text-right text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {colaboradores.map((colaborador, index) => (
                                        <tr
                                            key={colaborador.id}
                                            style={{
                                                borderBottom: index < colaboradores.length - 1 ? '1px solid #2a2a2a' : 'none',
                                            }}
                                        >
                                            <td className="px-6 py-4 text-sm" style={{ color: '#e5e5e5' }}>
                                                {colaborador.nombre_completo}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {colaborador.edad}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {colaborador.telefono}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {colaborador.email}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleOpenEmpresasModal(colaborador)}
                                                        className="p-2 rounded-lg transition-colors"
                                                        style={{ color: '#10b981' }}
                                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1a1a1a')}
                                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                                                        title="Gestionar empresas"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                                            />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() => handleOpenModal(colaborador)}
                                                        className="p-2 rounded-lg transition-colors"
                                                        style={{ color: '#0ea5e9' }}
                                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1a1a1a')}
                                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                            />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(colaborador.id)}
                                                        className="p-2 rounded-lg transition-colors"
                                                        style={{ color: '#ef4444' }}
                                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1a1a1a')}
                                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                            />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Vista Mobile/Tablet - Cards */}
                        <div className="lg:hidden divide-y divide-gray-800">
                            {colaboradores.map((colaborador) => (
                                <div key={colaborador.id} className="p-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base font-semibold truncate" style={{ color: '#e5e5e5' }}>
                                                {colaborador.nombre_completo}
                                            </h3>
                                            <p className="text-sm mt-1" style={{ color: '#a3a3a3' }}>
                                                {colaborador.edad} años
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1 ml-2">
                                            <button
                                                onClick={() => handleOpenEmpresasModal(colaborador)}
                                                className="p-2 rounded-lg transition-colors"
                                                style={{ color: '#10b981' }}
                                                title="Empresas"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleOpenModal(colaborador)}
                                                className="p-2 rounded-lg transition-colors"
                                                style={{ color: '#0ea5e9' }}
                                                title="Editar"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(colaborador.id)}
                                                className="p-2 rounded-lg transition-colors"
                                                style={{ color: '#ef4444' }}
                                                title="Eliminar"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-1 text-sm">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                            <span style={{ color: '#a3a3a3' }}>{colaborador.telefono}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            <span className="truncate" style={{ color: '#a3a3a3' }}>{colaborador.email}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Modal Crear/Editar */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div
                        className="w-full max-w-md rounded-xl p-6"
                        style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                    >
                        <h2 className="text-2xl font-bold mb-4" style={{ color: '#e5e5e5' }}>
                            {editingColaborador ? 'Editar Colaborador' : 'Agregar Colaborador'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {errors.general && (
                                <div
                                    className="px-4 py-3 rounded-lg text-sm"
                                    style={{
                                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                        borderWidth: '1px',
                                        borderColor: 'rgba(239, 68, 68, 0.2)',
                                        color: '#ef4444',
                                    }}
                                >
                                    {errors.general}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Nombre Completo
                                </label>
                                <input
                                    type="text"
                                    value={formData.nombre_completo}
                                    onChange={(e) => setFormData({ ...formData, nombre_completo: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.nombre_completo ? '#ef4444' : '#2a2a2a',
                                    }}
                                    placeholder="Nombres y apellidos"
                                    disabled={isSaving}
                                />
                                {errors.nombre_completo && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.nombre_completo}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Edad
                                </label>
                                <input
                                    type="number"
                                    value={formData.edad}
                                    onChange={(e) => setFormData({ ...formData, edad: Number(e.target.value) })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.edad ? '#ef4444' : '#2a2a2a',
                                    }}
                                    min="18"
                                    max="100"
                                    disabled={isSaving}
                                />
                                {errors.edad && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.edad}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Teléfono
                                </label>
                                <input
                                    type="text"
                                    value={formData.telefono}
                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.telefono ? '#ef4444' : '#2a2a2a',
                                    }}
                                    placeholder="(Código de país) Número de teléfono"
                                    disabled={isSaving}
                                />
                                {errors.telefono && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.telefono}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.email ? '#ef4444' : '#2a2a2a',
                                    }}
                                    placeholder="Coloca un email válido"
                                    disabled={isSaving}
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="flex-1 px-4 py-2 rounded-lg border transition-colors"
                                    style={{ borderColor: '#2a2a2a', color: '#e5e5e5' }}
                                    disabled={isSaving}
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors disabled:opacity-50"
                                    disabled={isSaving}
                                >
                                    {isSaving ? 'Guardando...' : editingColaborador ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Asociar Empresas */}
            {isEmpresasModalOpen && selectedColaborador && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div
                        className="w-full max-w-md rounded-xl p-6 max-h-[80vh] overflow-y-auto"
                        style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                    >
                        <h2 className="text-2xl font-bold mb-4" style={{ color: '#e5e5e5' }}>
                            Asociar Empresas
                        </h2>
                        <p className="mb-4" style={{ color: '#a3a3a3' }}>
                            {selectedColaborador.nombre_completo}
                        </p>

                        <div className="space-y-2 mb-6">
                            {empresas.length === 0 ? (
                                <p style={{ color: '#a3a3a3' }}>No hay empresas disponibles</p>
                            ) : (
                                empresas.map((empresa) => (
                                    <label
                                        key={empresa.id}
                                        className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors"
                                        style={{ backgroundColor: '#141414' }}
                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2a2a2a')}
                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#141414')}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedEmpresaIds.includes(empresa.id)}
                                            onChange={() => handleToggleEmpresa(empresa.id)}
                                            className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-600"
                                        />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                                {empresa.nombre_comercial}
                                            </p>
                                            <p className="text-xs" style={{ color: '#737373' }}>
                                                {empresa.razon_social}
                                            </p>
                                        </div>
                                    </label>
                                ))
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={handleCloseEmpresasModal}
                                className="flex-1 px-4 py-2 rounded-lg border transition-colors"
                                style={{ borderColor: '#2a2a2a', color: '#e5e5e5' }}
                                disabled={isSaving}
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleSaveEmpresas}
                                className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors disabled:opacity-50"
                                disabled={isSaving}
                            >
                                {isSaving ? 'Guardando...' : 'Guardar'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Alert
                isOpen={alert.isOpen}
                title={alert.title}
                message={alert.message}
                type={alert.type}
                onConfirm={alert.onConfirm}
                onCancel={alert.onCancel}
                confirmText="Aceptar"
                cancelText="Cancelar"
            />
        </div>
    );
}
