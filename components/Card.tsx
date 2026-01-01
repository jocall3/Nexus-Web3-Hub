
import React from 'react';

interface CardProps {
    title?: string;
    subtitle?: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ title, subtitle, icon, children, className = "" }) => {
    return (
        <div className={`bg-slate-800/40 border border-slate-700/50 backdrop-blur-md rounded-2xl overflow-hidden ${className}`}>
            {(title || icon) && (
                <div className="px-6 py-4 border-b border-slate-700/50 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        {icon && <div className="p-2 bg-slate-700/50 rounded-lg">{icon}</div>}
                        <div>
                            {title && <h3 className="text-lg font-bold text-slate-100">{title}</h3>}
                            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
                        </div>
                    </div>
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
};

export default Card;
