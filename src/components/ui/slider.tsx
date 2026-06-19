'use client';

import React, { useState } from 'react';

export interface SliderProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: string;
  showValue?: boolean;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      className = '',
      label,
      showValue = true,
      min = 0,
      max = 100,
      step = 1,
      value = 50,
      onChange,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState<number>(
      Number(value) || 50
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = Number(e.target.value);
      setInternalValue(newValue);
      onChange?.(newValue);
    };

    const percentage = ((internalValue - Number(min)) / (Number(max) - Number(min))) * 100;

    return (
      <div className="w-full">
        {label && (
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-noetic-gold">
              {label}
            </label>
            {showValue && (
              <span className="text-xs font-mono text-cognition-cyan">
                {internalValue.toFixed(0)}
              </span>
            )}
          </div>
        )}
        <div className="relative">
          <input
            ref={ref}
            type="range"
            min={min}
            max={max}
            step={step}
            value={internalValue}
            onChange={handleChange}
            className={`w-full h-2 bg-gradient-to-r from-intellect-blue/20 to-cognition-cyan/20 rounded-lg appearance-none cursor-pointer slider ${className}`}
            style={{
              backgroundImage: `linear-gradient(to right, var(--color-noetic-gold) 0%, var(--color-noetic-gold) ${percentage}%, var(--color-intellect-blue)/20 ${percentage}%, var(--color-intellect-blue)/20 100%)`,
            }}
            {...props}
          />
        </div>
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: var(--color-noetic-gold);
            border: 2px solid var(--color-void);
            cursor: pointer;
            box-shadow: 0 0 8px rgba(201, 168, 76, 0.4);
            transition: all 0.2s ease;
          }

          .slider::-webkit-slider-thumb:hover {
            transform: scale(1.1);
            box-shadow: 0 0 12px rgba(201, 168, 76, 0.6);
          }

          .slider::-moz-range-thumb {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: var(--color-noetic-gold);
            border: 2px solid var(--color-void);
            cursor: pointer;
            box-shadow: 0 0 8px rgba(201, 168, 76, 0.4);
            transition: all 0.2s ease;
          }

          .slider::-moz-range-thumb:hover {
            transform: scale(1.1);
            box-shadow: 0 0 12px rgba(201, 168, 76, 0.6);
          }
        `}</style>
      </div>
    );
  }
);

Slider.displayName = 'Slider';
