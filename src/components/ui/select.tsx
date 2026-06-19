'use client';

import React, { useState } from 'react';

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  options: Array<{ value: string | number; label: string }>;
  onChange?: (value: string | number) => void;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className = '', label, options, onChange, error, value, ...props },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-noetic-gold mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            value={value}
            onChange={(e) => {
              onChange?.(
                e.target.value.includes('.')
                  ? parseFloat(e.target.value)
                  : e.target.value
              );
            }}
            onFocus={() => setIsOpen(true)}
            onBlur={() => setIsOpen(false)}
            className={`w-full px-4 py-2 bg-void/40 border border-intellect-blue/30 rounded-[6px] text-cognition-cyan font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-noetic-gold focus-visible:border-transparent transition-all duration-200 appearance-none cursor-pointer ${
              error ? 'border-red-500/50' : ''
            } ${className}`}
            {...props}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-void text-cognition-cyan"
              >
                {option.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
            <svg
              className={`w-4 h-4 text-intellect-blue/60 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
        {error && <p className="text-red-500/70 text-sm mt-1">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
