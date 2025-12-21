import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    title?: string;
    subtitle?: string;
    footer?: ReactNode;
    className?: string;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export function Card({
    children,
    title,
    subtitle,
    footer,
    className = '',
    padding = 'md',
}: CardProps) {
    return (
        <div
            className={`
        bg-white rounded-lg shadow-md border border-gray-200
        ${className}
      `}
        >
            {(title || subtitle) && (
                <div className={`border-b border-gray-200 ${paddingStyles[padding]}`}>
                    {title && (
                        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    )}
                    {subtitle && (
                        <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
                    )}
                </div>
            )}

            <div className={paddingStyles[padding]}>
                {children}
            </div>

            {footer && (
                <div className={`border-t border-gray-200 bg-gray-50 ${paddingStyles[padding]}`}>
                    {footer}
                </div>
            )}
        </div>
    );
}
