/**
 * Alert - Componente de alerta personalizado
 * Reemplaza alert() y confirm() nativos con diseño dark mode
 */

interface AlertProps {
    isOpen: boolean;
    title: string;
    message: string;
    type?: 'info' | 'warning' | 'error' | 'success';
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel?: () => void;
}

export function Alert({
    isOpen,
    title,
    message,
    type = 'info',
    confirmText = 'Aceptar',
    cancelText = 'Cancelar',
    onConfirm,
    onCancel,
}: AlertProps) {
    if (!isOpen) return null;

    const colors = {
        info: { icon: '#0ea5e9', bg: 'rgba(14, 165, 233, 0.1)', border: 'rgba(14, 165, 233, 0.2)' },
        warning: { icon: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.2)' },
        error: { icon: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.2)' },
        success: { icon: '#10b981', bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.2)' },
    };

    const color = colors[type];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
            <div
                className="w-full max-w-sm rounded-xl p-6 shadow-2xl"
                style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}
            >
                {/* Ícono y título */}
                <div className="flex items-start gap-4 mb-4">
                    <div
                        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: color.bg, borderWidth: '1px', borderColor: color.border }}
                    >
                        {type === 'warning' && (
                            <svg className="w-6 h-6" fill="none" stroke={color.icon} viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        )}
                        {type === 'error' && (
                            <svg className="w-6 h-6" fill="none" stroke={color.icon} viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        )}
                        {type === 'success' && (
                            <svg className="w-6 h-6" fill="none" stroke={color.icon} viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        )}
                        {type === 'info' && (
                            <svg className="w-6 h-6" fill="none" stroke={color.icon} viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        )}
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold" style={{ color: '#e5e5e5' }}>
                            {title}
                        </h3>
                        <p className="mt-1 text-sm" style={{ color: '#a3a3a3' }}>
                            {message}
                        </p>
                    </div>
                </div>

                {/* Botones */}
                <div className="flex gap-3">
                    {onCancel && (
                        <button
                            onClick={onCancel}
                            className="flex-1 px-4 py-2 rounded-lg border transition-colors hover:bg-opacity-10"
                            style={{ borderColor: '#2a2a2a', color: '#e5e5e5' }}
                        >
                            {cancelText}
                        </button>
                    )}
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2 rounded-lg text-white transition-colors"
                        style={{ backgroundColor: color.icon }}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
