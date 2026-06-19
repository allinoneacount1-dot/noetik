'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { PortfolioWidget } from '@/components/noetic/portfolio-widget';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Position {
  symbol: string;
  amount: number;
  value: number;
  change: number;
}

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState('portfolio');

  // Mock data
  const portfolioValue = 124500.5;
  const dayChange = 2.45;
  const positions: Position[] = [
    { symbol: 'ETH', amount: 2.5, value: 4250, change: 3.2 },
    { symbol: 'BTC', amount: 0.15, value: 6450, change: 1.8 },
    { symbol: 'NOEK', amount: 50000, value: 18750, change: 5.4 },
  ];

  const comprehensionFeed = [
    {
      id: 1,
      timestamp: '2 hours ago',
      action: 'AI detected market volatility',
      description: 'Ethereum volatility index increased by 0.8%',
      type: 'analysis',
    },
    {
      id: 2,
      timestamp: '4 hours ago',
      action: 'Portfolio rebalance executed',
      description: 'Adjusted allocation: +2% BTC, -1.5% ETH',
      type: 'trade',
    },
    {
      id: 3,
      timestamp: '6 hours ago',
      action: 'Risk appetite threshold crossed',
      description: 'Reduced position size due to market conditions',
      type: 'risk',
    },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar onNavigate={setActiveSection} />

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen bg-gradient-to-br from-void via-void/95 to-void/90 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-noetic-gold font-display mb-2">
            Portfolio Dashboard
          </h1>
          <p className="text-intellect-blue/70 font-mono text-sm">
            Real-time AI-powered portfolio management
          </p>
        </div>

        {/* Portfolio Stats */}
        {activeSection === 'portfolio' && (
          <div>
            {/* Main Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <PortfolioWidget
                title="Total Portfolio Value"
                value={`$${portfolioValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
                change={dayChange}
                changeLabel="24h"
                icon="💰"
                sparkline={[120, 125, 118, 130, 128, 135, 140, 138, 145, 150]}
              />
              <PortfolioWidget
                title="AI Agent Status"
                value="Analyzing"
                icon="🤖"
              />
              <PortfolioWidget
                title="Risk Level"
                value="Medium"
                change={-0.5}
                changeLabel="vs. target"
                icon="⚡"
              />
            </div>

            {/* Positions Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Active Positions */}
              <Card variant="default">
                <CardHeader className="border-b border-intellect-blue/20">
                  <h3 className="text-lg font-bold text-noetic-gold font-display">
                    Active Positions
                  </h3>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-intellect-blue/20">
                    {positions.map((pos) => (
                      <div
                        key={pos.symbol}
                        className="px-6 py-4 flex items-center justify-between hover:bg-intellect-blue/5 transition-colors"
                      >
                        <div>
                          <p className="font-mono font-bold text-cognition-cyan">
                            {pos.symbol}
                          </p>
                          <p className="text-xs text-intellect-blue/60">
                            {pos.amount} units
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-noetic-gold">
                            ${pos.value.toLocaleString()}
                          </p>
                          <p
                            className={`text-xs font-mono ${
                              pos.change > 0
                                ? 'text-green-400'
                                : 'text-red-400'
                            }`}
                          >
                            {pos.change > 0 ? '+' : ''}
                            {pos.change.toFixed(2)}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI Comprehension Feed */}
              <Card variant="default">
                <CardHeader className="border-b border-intellect-blue/20">
                  <h3 className="text-lg font-bold text-noetic-gold font-display">
                    AI Activity Feed
                  </h3>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-intellect-blue/20 max-h-96 overflow-y-auto">
                    {comprehensionFeed.map((item) => (
                      <div
                        key={item.id}
                        className="px-6 py-4 hover:bg-intellect-blue/5 transition-colors cursor-pointer border-l-2 border-transparent hover:border-noetic-gold/50"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`text-lg flex-shrink-0 ${
                              item.type === 'analysis'
                                ? '📊'
                                : item.type === 'trade'
                                  ? '💱'
                                  : '⚠️'
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-mono text-cognition-cyan font-bold">
                              {item.action}
                            </p>
                            <p className="text-xs text-intellect-blue/60 mt-1">
                              {item.description}
                            </p>
                            <p className="text-xs text-intellect-blue/40 mt-2">
                              {item.timestamp}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button variant="primary" size="lg">
                Configure AI Agent
              </Button>
              <Button variant="secondary" size="lg">
                View Analytics
              </Button>
            </div>
          </div>
        )}

        {/* Other Sections Placeholder */}
        {activeSection !== 'portfolio' && (
          <Card variant="default">
            <CardContent className="p-12 text-center">
              <p className="text-intellect-blue/70 font-mono">
                Section: {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} (Coming soon)
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
