'use client';

import React from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, icon, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-noetic-gold mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-intellect-blue/60">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full px-4 py-2 ${
              icon ? 'pl-10' : ''
            } bg-void/40 border border-intellect-blue/30 rounded-[6px] text-cognition-cyan placeholder:text-intellect-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-noetic-gold focus-visible:border-transparent transition-all duration-200 ${
              error ? 'border-red-500/50' : ''
            } ${className}`}
            {...props}
          />
        </div>
        {error && <p className="text-red-500/70 text-sm mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
