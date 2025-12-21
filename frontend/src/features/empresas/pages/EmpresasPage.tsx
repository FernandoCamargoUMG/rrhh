import { useState, useEffect } from 'react';
import { empresaRepository, municipioRepository, paisRepository, departamentoRepository } from '@/core/infrastructure/repositories';
import type { Empresa, Municipio, Pais, Departamento, CreateEmpresaDto } from '@/core/domain/entities';
import type { ApiError } from '@/shared/types';
import { Alert } from '@/shared/components';

export default function EmpresasPage() {
    const [empresas, setEmpresas] = useState<Empresa[]>([]);
    const [paises, setPaises] = useState<Pais[]>([]);
    const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
    const [municipios, setMunicipios] = useState<Municipio[]>([]);
    const [selectedPaisId, setSelectedPaisId] = useState<number>(0);
    const [selectedDepartamentoId, setSelectedDepartamentoId] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmpresa, setEditingEmpresa] = useState<Empresa | null>(null);
    const [formData, setFormData] = useState<CreateEmpresaDto>({
        nit: '',
        razon_social: '',
        nombre_comercial: '',
        telefono: '',
        email: '',
        municipio_id: 0,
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
            const [empresasData, paisesData] = await Promise.all([
                empresaRepository.getAll(),
                paisRepository.getAll(),
            ]);
            setEmpresas(empresasData);
            setPaises(paisesData);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = async (empresa?: Empresa) => {
        if (empresa) {
            setEditingEmpresa(empresa);
            setFormData({
                nit: empresa.nit,
                razon_social: empresa.razon_social,
                nombre_comercial: empresa.nombre_comercial,
                telefono: empresa.telefono,
                email: empresa.email,
                municipio_id: empresa.municipio_id,
            });
            
            // Cargar departamentos y municipios para edición
            if (empresa.municipio?.departamento?.pais_id) {
                setSelectedPaisId(empresa.municipio.departamento.pais_id);
                const depts = await departamentoRepository.getAll();
                setDepartamentos(depts.filter(d => d.pais_id === empresa.municipio.departamento.pais_id));
                
                if (empresa.municipio.departamento_id) {
                    setSelectedDepartamentoId(empresa.municipio.departamento_id);
                    const munics = await municipioRepository.getAll();
                    setMunicipios(munics.filter(m => m.departamento_id === empresa.municipio.departamento_id));
                }
            }
        } else {
            setEditingEmpresa(null);
            setFormData({
                nit: '',
                razon_social: '',
                nombre_comercial: '',
                telefono: '',
                email: '',
                municipio_id: 0,
            });
            setSelectedPaisId(0);
            setSelectedDepartamentoId(0);
            setDepartamentos([]);
            setMunicipios([]);
        }
        setErrors({});
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingEmpresa(null);
        setFormData({
            nit: '',
            razon_social: '',
            nombre_comercial: '',
            telefono: '',
            email: '',
            municipio_id: 0,
        });
        setErrors({});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        // Validaciones
        if (!formData.nit || formData.nit.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa el NIT de la empresa',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        if (!formData.razon_social || formData.razon_social.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa la razón social',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        if (!formData.nombre_comercial || formData.nombre_comercial.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa el nombre comercial',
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

        if (!formData.municipio_id || formData.municipio_id === 0) {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, selecciona un municipio específico',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        setIsSaving(true);

        try {
            if (editingEmpresa) {
                await empresaRepository.update(editingEmpresa.id, formData);
            } else {
                await empresaRepository.create(formData);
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
                setErrors({ general: apiError.message || 'Error al guardar la empresa' });
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        setAlert({
            isOpen: true,
            title: '¿Confirmar eliminación?',
            message: '¿Estás seguro de eliminar esta empresa? Esta acción no se puede deshacer.',
            type: 'error',
            onConfirm: async () => {
                setAlert({ ...alert, isOpen: false });
                try {
                    await empresaRepository.delete(id);
                    await loadData();
                } catch (error) {
                    const apiError = error as ApiError;
                    setAlert({
                        isOpen: true,
                        title: 'Error',
                        message: apiError.message || 'Error al eliminar la empresa',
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
                        Empresas
                    </h1>
                    <p className="mt-1 text-sm sm:text-base" style={{ color: '#a3a3a3' }}>
                        Gestión de empresas registradas
                    </p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={paises.length === 0}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="hidden sm:inline">Agregar Empresa</span>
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
                ) : empresas.length === 0 ? (
                    <div className="text-center py-12">
                        <p style={{ color: '#a3a3a3' }}>No hay empresas registradas</p>
                    </div>
                ) : (
                    <>
                        {/* Vista Desktop - Tabla */}
                        <div className="hidden lg:block overflow-x-auto">
                            <table className="w-full">
                                <thead style={{ backgroundColor: '#141414', borderBottom: '1px solid #2a2a2a' }}>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            NIT
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Razón Social
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Nombre Comercial
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            País
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Departamento
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Municipio
                                        </th>
                                        <th className="px-6 py-3 text-right text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {empresas.map((empresa, index) => (
                                        <tr
                                            key={empresa.id}
                                            style={{
                                                borderBottom: index < empresas.length - 1 ? '1px solid #2a2a2a' : 'none',
                                            }}
                                        >
                                            <td className="px-6 py-4 text-sm" style={{ color: '#e5e5e5' }}>
                                                {empresa.nit}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#e5e5e5' }}>
                                                {empresa.razon_social}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {empresa.nombre_comercial}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {empresa.municipio?.departamento?.pais?.nombre || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {empresa.municipio?.departamento?.nombre || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: '#a3a3a3' }}>
                                                {empresa.municipio?.nombre || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleOpenModal(empresa)}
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
                                                        onClick={() => handleDelete(empresa.id)}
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
                            {empresas.map((empresa) => (
                                <div key={empresa.id} className="p-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base font-semibold truncate" style={{ color: '#e5e5e5' }}>
                                                {empresa.nombre_comercial}
                                            </h3>
                                            <p className="text-sm mt-1" style={{ color: '#a3a3a3' }}>
                                                {empresa.razon_social}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1 ml-2">
                                            <button
                                                onClick={() => handleOpenModal(empresa)}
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
                                                onClick={() => handleDelete(empresa.id)}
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
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            <span style={{ color: '#a3a3a3' }}>NIT: {empresa.nit}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="truncate" style={{ color: '#a3a3a3' }}>{empresa.municipio?.departamento?.pais?.nombre || 'N/A'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                            </svg>
                                            <span className="truncate" style={{ color: '#a3a3a3' }}>{empresa.municipio?.departamento?.nombre || 'N/A'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span className="truncate" style={{ color: '#a3a3a3' }}>{empresa.municipio?.nombre || 'N/A'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                            <span style={{ color: '#a3a3a3' }}>{empresa.telefono}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#a3a3a3' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            <span className="truncate" style={{ color: '#a3a3a3' }}>{empresa.email}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div
                        className="w-full max-w-2xl rounded-xl p-6 max-h-[90vh] overflow-y-auto"
                        style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                    >
                        <h2 className="text-2xl font-bold mb-4" style={{ color: '#e5e5e5' }}>
                            {editingEmpresa ? 'Editar Empresa' : 'Agregar Empresa'}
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

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                        NIT
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.nit}
                                        onChange={(e) => setFormData({ ...formData, nit: e.target.value })}
                                        className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                        style={{
                                            backgroundColor: '#141414',
                                            color: '#e5e5e5',
                                            borderColor: errors.nit ? '#ef4444' : '#2a2a2a',
                                        }}
                                        placeholder="123456789-0"
                                        disabled={isSaving}
                                    />
                                    {errors.nit && (
                                        <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                            {errors.nit}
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
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Razón Social
                                </label>
                                <input
                                    type="text"
                                    value={formData.razon_social}
                                    onChange={(e) => setFormData({ ...formData, razon_social: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.razon_social ? '#ef4444' : '#2a2a2a',
                                    }}
                                    placeholder="Empresa S.A."
                                    disabled={isSaving}
                                />
                                {errors.razon_social && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.razon_social}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Nombre Comercial
                                </label>
                                <input
                                    type="text"
                                    value={formData.nombre_comercial}
                                    onChange={(e) => setFormData({ ...formData, nombre_comercial: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.nombre_comercial ? '#ef4444' : '#2a2a2a',
                                    }}
                                    placeholder="Mi Empresa"
                                    disabled={isSaving}
                                />
                                {errors.nombre_comercial && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.nombre_comercial}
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
                                    placeholder="contacto@empresa.com"
                                    disabled={isSaving}
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                        País
                                    </label>
                                    <select
                                        value={selectedPaisId}
                                        onChange={async (e) => {
                                            const paisId = Number(e.target.value);
                                            setSelectedPaisId(paisId);
                                            setSelectedDepartamentoId(0);
                                            setFormData({ ...formData, municipio_id: 0 });
                                            setDepartamentos([]);
                                            setMunicipios([]);
                                            
                                            if (paisId > 0) {
                                                const depts = await departamentoRepository.getAll();
                                                setDepartamentos(depts.filter(d => d.pais_id === paisId));
                                            }
                                        }}
                                        className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                        style={{
                                            backgroundColor: '#141414',
                                            color: '#e5e5e5',
                                            borderColor: '#2a2a2a',
                                        }}
                                        disabled={isSaving}
                                    >
                                        <option value="0">Selecciona un país</option>
                                        {paises.map((pais) => (
                                            <option key={pais.id} value={pais.id}>
                                                {pais.nombre}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                        Departamento
                                    </label>
                                    <select
                                        value={selectedDepartamentoId}
                                        onChange={async (e) => {
                                            const deptId = Number(e.target.value);
                                            setSelectedDepartamentoId(deptId);
                                            setFormData({ ...formData, municipio_id: 0 });
                                            setMunicipios([]);
                                            
                                            if (deptId > 0) {
                                                const munics = await municipioRepository.getAll();
                                                setMunicipios(munics.filter(m => m.departamento_id === deptId));
                                            }
                                        }}
                                        className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                        style={{
                                            backgroundColor: '#141414',
                                            color: '#e5e5e5',
                                            borderColor: '#2a2a2a',
                                        }}
                                        disabled={isSaving || selectedPaisId === 0}
                                    >
                                        <option value="0">Selecciona un departamento</option>
                                        {departamentos.map((departamento) => (
                                            <option key={departamento.id} value={departamento.id}>
                                                {departamento.nombre}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                        Municipio
                                    </label>
                                    <select
                                        value={formData.municipio_id}
                                        onChange={(e) => setFormData({ ...formData, municipio_id: Number(e.target.value) })}
                                        className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                        style={{
                                            backgroundColor: '#141414',
                                            color: '#e5e5e5',
                                            borderColor: errors.municipio_id ? '#ef4444' : '#2a2a2a',
                                        }}
                                        disabled={isSaving || selectedDepartamentoId === 0}
                                    >
                                        <option value="0">Selecciona un municipio</option>
                                        {municipios.map((municipio) => (
                                            <option key={municipio.id} value={municipio.id}>
                                                {municipio.nombre}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.municipio_id && (
                                        <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                            {errors.municipio_id}
                                        </p>
                                    )}
                                </div>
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
                                    {isSaving ? 'Guardando...' : editingEmpresa ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </form>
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
