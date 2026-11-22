import React from 'react';

export default function Card({ icon, title, children, className = '', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-2xl shadow-md hover:shadow-xl
        border border-gray-100 hover:border-green-200
        p-5 sm:p-6
        transition-all duration-300 ease-out
        hover:-translate-y-1
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {(icon || title) && (
        <div className="flex items-center gap-3 mb-3">
          {icon && (
            <span className="text-2xl flex-shrink-0">{icon}</span>
          )}
          {title && (
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
