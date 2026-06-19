'use client';

import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export interface PortfolioWidgetProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  sparkline?: number[];
  icon?: React.ReactNode;
}

export const PortfolioWidget: React.FC<PortfolioWidgetProps> = ({
  title,
  value,
  change,
  changeLabel,
  sparkline,
  icon,
}) => {
  const isPositive = change !== undefined && change > 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const changeBg = isPositive ? 'bg-green-400/10' : 'bg-red-400/10';

  return (
    <Card variant="default" className="group hover:variant-elevated transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm text-intellect-blue/70 font-mono mb-1">
              {title}
            </p>
            <h3 className="text-2xl font-bold text-noetic-gold font-display">
              {value}
            </h3>
          </div>
          {icon && (
            <div className="text-3xl opacity-50 group-hover:opacity-100 transition-opacity">
              {icon}
            </div>
          )}
        </div>

        {/* Sparkline chart */}
        {sparkline && (
          <div className="mb-4 h-8">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 32"
              preserveAspectRatio="none"
            >
              <polyline
                points={sparkline
                  .map((v, i) => `${(i / sparkline.length) * 100},${32 - (v / Math.max(...sparkline)) * 32}`)
                  .join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-noetic-gold/60"
              />
            </svg>
          </div>
        )}

        {/* Change indicator */}
        {change !== undefined && (
          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-[4px] ${changeBg}`}>
            <span className={`text-xs font-mono font-bold ${changeColor}`}>
              {isPositive ? '+' : ''}
              {change.toFixed(2)}%
            </span>
            {changeLabel && (
              <span className="text-xs text-intellect-blue/60">{changeLabel}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
