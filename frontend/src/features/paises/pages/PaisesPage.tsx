import { useState, useEffect } from 'react';
import { paisRepository } from '@/core/infrastructure/repositories';
import type { Pais, CreatePaisDto } from '@/core/domain/entities';
import type { ApiError } from '@/shared/types';
import { Alert } from '@/shared/components';

export default function PaisesPage() {
    const [paises, setPaises] = useState<Pais[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPais, setEditingPais] = useState<Pais | null>(null);
    const [formData, setFormData] = useState<CreatePaisDto>({ nombre: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);
    const [alert, setAlert] = useState<{ isOpen: boolean; title: string; message: string; type: 'info' | 'warning' | 'error' | 'success'; onConfirm: () => void; onCancel?: () => void }>({ isOpen: false, title: '', message: '', type: 'info', onConfirm: () => {} });

    // Cargar países al montar el componente
    useEffect(() => {
        loadPaises();
    }, []);

    const loadPaises = async () => {
        try {
            setIsLoading(true);
            const data = await paisRepository.getAll();
            setPaises(data);
        } catch (error) {
            console.error('Error al cargar países:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = (pais?: Pais) => {
        if (pais) {
            setEditingPais(pais);
            setFormData({ nombre: pais.nombre });
        } else {
            setEditingPais(null);
            setFormData({ nombre: '' });
        }
        setErrors({});
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingPais(null);
        setFormData({ nombre: '' });
        setErrors({});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        // Validar que el nombre no esté vacío
        if (!formData.nombre || formData.nombre.trim() === '') {
            setAlert({
                isOpen: true,
                title: 'Campo requerido',
                message: 'Por favor, ingresa el nombre del país',
                type: 'warning',
                onConfirm: () => setAlert({ ...alert, isOpen: false }),
            });
            return;
        }

        setIsSaving(true);

        try {
            if (editingPais) {
                await paisRepository.update(editingPais.id, formData);
            } else {
                await paisRepository.create(formData);
            }
            await loadPaises();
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
                setErrors({ general: apiError.message || 'Error al guardar el país' });
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        setAlert({
            isOpen: true,
            title: '¿Confirmar eliminación?',
            message: '¿Estás seguro de eliminar este país? Esta acción no se puede deshacer.',
            type: 'error',
            onConfirm: async () => {
                setAlert({ ...alert, isOpen: false });
                try {
                    await paisRepository.delete(id);
                    await loadPaises();
                } catch (error) {
                    const apiError = error as ApiError;
                    setAlert({
                        isOpen: true,
                        title: 'Error',
                        message: apiError.message || 'Error al eliminar el país',
                        type: 'error',
                        onConfirm: () => setAlert({ ...alert, isOpen: false }),
                    });
                }
            },
            onCancel: () => setAlert({ ...alert, isOpen: false }),
        });
    };

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold" style={{ color: '#e5e5e5' }}>
                        Gestion de Paises
                    </h1>
                    <p className="mt-1" style={{ color: '#a3a3a3' }}>
                        Registros
                    </p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Agregar País
                </button>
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
                ) : paises.length === 0 ? (
                    <div className="text-center py-12">
                        <p style={{ color: '#a3a3a3' }}>No hay países registrados</p>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead style={{ backgroundColor: '#141414', borderBottom: '1px solid #2a2a2a' }}>
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                    Nombre
                                </th>
                                <th className="px-6 py-3 text-right text-sm font-medium" style={{ color: '#e5e5e5' }}>
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {paises.map((pais, index) => (
                                <tr
                                    key={pais.id}
                                    style={{
                                        borderBottom: index < paises.length - 1 ? '1px solid #2a2a2a' : 'none',
                                    }}
                                >
                                    <td className="px-6 py-4 text-sm" style={{ color: '#e5e5e5' }}>
                                        {pais.nombre}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleOpenModal(pais)}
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
                                                onClick={() => handleDelete(pais.id)}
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
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div
                        className="w-full max-w-md rounded-xl p-6"
                        style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
                    >
                        <h2 className="text-2xl font-bold mb-4" style={{ color: '#e5e5e5' }}>
                            {editingPais ? 'Editar País' : 'Agregar País'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {errors.general && (
                                <div
                                    className="px-4 py-3 rounded-lg text-sm"
                                    style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderWidth: '1px', borderColor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                                >
                                    {errors.general}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: '#e5e5e5' }}>
                                    Nombre del país
                                </label>
                                <input
                                    type="text"
                                    value={formData.nombre}
                                    onChange={(e) => setFormData({ nombre: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary-600"
                                    style={{
                                        backgroundColor: '#141414',
                                        color: '#e5e5e5',
                                        borderColor: errors.nombre ? '#ef4444' : '#2a2a2a',
                                    }}
                                    placeholder="Ingresa el nombre del país"
                                    disabled={isSaving}
                                />
                                {errors.nombre && (
                                    <p className="mt-1 text-sm" style={{ color: '#ef4444' }}>
                                        {errors.nombre}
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
                                    {isSaving ? 'Guardando...' : editingPais ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Alert personalizado */}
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
