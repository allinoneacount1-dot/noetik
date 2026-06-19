'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}

export interface SidebarProps {
  items?: SidebarItem[];
  onNavigate?: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ items = [], onNavigate }) => {
  const [isOpen, setIsOpen] = useState(true);

  const defaultItems: SidebarItem[] = [
    { id: 'portfolio', label: 'Portfolio', icon: '💼', active: true },
    { id: 'positions', label: 'Active Positions', icon: '📊', active: false },
    { id: 'activity', label: 'Activity Feed', icon: '⚡', active: false },
    { id: 'settings', label: 'Settings', icon: '⚙️', active: false },
  ];

  const displayItems = items.length > 0 ? items : defaultItems;

  return (
    <div
      className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-void/80 to-void border-r border-intellect-blue/20 backdrop-blur-sm transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      {/* Header */}
      <div className="h-20 border-b border-intellect-blue/20 flex items-center justify-between px-4">
        {isOpen && (
          <h2 className="text-lg font-bold text-noetic-gold font-display">
            NOETIK
          </h2>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-noetic-gold/10 rounded transition-colors"
          aria-label="Toggle sidebar"
        >
          <svg
            className="w-5 h-5 text-noetic-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="mt-4 space-y-2 px-2">
        {displayItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate?.(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-[6px] transition-all duration-200 ${
              item.active
                ? 'bg-noetic-gold/20 border border-noetic-gold/40 text-noetic-gold'
                : 'text-intellect-blue/70 hover:bg-intellect-blue/10 hover:text-intellect-blue'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {isOpen && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* AI Status Indicator */}
      <div className="absolute bottom-6 left-4 right-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cognition-cyan rounded-full animate-pulse" />
          {isOpen && (
            <span className="text-xs text-cognition-cyan font-mono">
              AI Active
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
