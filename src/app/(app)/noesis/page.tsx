'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Select } from '@/components/ui/select';

interface OrbParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

interface NoesisConfig {
  riskAppetite: number;
  tradingStyle: 'conservative' | 'balanced' | 'aggressive';
  comprehensionLevel: number;
  updateFrequency: number;
}

export default function NoesisPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<OrbParticle[]>([]);
  const animationRef = useRef<number | null>(null);

  const [config, setConfig] = useState<NoesisConfig>({
    riskAppetite: 50,
    tradingStyle: 'balanced',
    comprehensionLevel: 75,
    updateFrequency: 60,
  });

  // Initialize and animate the intellect orb
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Initialize particles
    const particleCount = 80;
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const orbRadius = 150;

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw central orb glow
      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        orbRadius
      );
      gradient.addColorStop(0, 'rgba(201, 168, 76, 0.2)');
      gradient.addColorStop(0.5, 'rgba(0, 212, 170, 0.1)');
      gradient.addColorStop(1, 'rgba(74, 124, 155, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw orb core
      ctx.strokeStyle = `rgba(201, 168, 76, ${0.4 + Math.sin(Date.now() / 1000) * 0.1})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Inner ring
      ctx.strokeStyle = `rgba(0, 212, 170, ${0.3 + Math.cos(Date.now() / 1500) * 0.1})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbRadius * 0.7, 0, Math.PI * 2);
      ctx.stroke();

      // Update and draw particles
      particlesRef.current.forEach((particle, i) => {
        const dx = centerX - particle.x;
        const dy = centerY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const force = (orbRadius - distance) * 0.0002;

        particle.vx += (dx / distance) * force;
        particle.vy += (dy / distance) * force;
        particle.vx *= 0.99;
        particle.vy *= 0.99;

        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        const distToCenter = Math.hypot(
          particle.x - centerX,
          particle.y - centerY
        );
        particle.opacity = 0.3 + 0.4 * (1 - distToCenter / (orbRadius * 2));

        // Draw particle
        ctx.fillStyle = `rgba(201, 168, 76, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const other = particlesRef.current[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.strokeStyle = `rgba(201, 168, 76, ${0.1 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });

      // Draw comprehension level indicator
      const comprehensionAngle =
        (config.comprehensionLevel / 100) * Math.PI * 2 - Math.PI / 2;
      const indicatorRadius = orbRadius + 30;
      ctx.fillStyle = 'rgba(0, 212, 170, 0.8)';
      ctx.beginPath();
      ctx.arc(
        centerX + Math.cos(comprehensionAngle) * indicatorRadius,
        centerY + Math.sin(comprehensionAngle) * indicatorRadius,
        4,
        0,
        Math.PI * 2
      );
      ctx.fill();

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [config.comprehensionLevel]);

  const handleConfigChange = (
    key: keyof NoesisConfig,
    value: string | number
  ) => {
    setConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const tradingStyles = [
    { value: 'conservative', label: 'Conservative' },
    { value: 'balanced', label: 'Balanced' },
    { value: 'aggressive', label: 'Aggressive' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-void via-void/95 to-void/90 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-noetic-gold font-display mb-2">
            Noesis AI Configuration
          </h1>
          <p className="text-intellect-blue/70 font-mono text-sm">
            Tune your AI agent's behavior, risk profile, and comprehension level
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Intellect Orb Visualization */}
          <Card variant="elevated">
            <CardHeader className="border-b border-intellect-blue/20">
              <h3 className="text-lg font-bold text-noetic-gold font-display">
                Intellect Orb
              </h3>
              <p className="text-xs text-intellect-blue/60 mt-2">
                Visual representation of AI comprehension and market sentiment
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative w-full aspect-square bg-void/30 rounded-[8px] border border-intellect-blue/20 overflow-hidden">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full"
                  style={{ display: 'block' }}
                />
                {/* Comprehension level display */}
                <div className="absolute bottom-4 right-4 text-right">
                  <p className="text-xs text-intellect-blue/60 font-mono">
                    Comprehension
                  </p>
                  <p className="text-lg font-bold text-cognition-cyan font-display">
                    {config.comprehensionLevel}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuration Controls */}
          <div className="space-y-6">
            {/* Risk Appetite Slider */}
            <Card variant="default">
              <CardContent className="p-6">
                <Slider
                  label="Risk Appetite"
                  min={0}
                  max={100}
                  step={5}
                  value={config.riskAppetite}
                  onChange={(value) => handleConfigChange('riskAppetite', value)}
                  showValue={true}
                />
                <p className="text-xs text-intellect-blue/60 mt-3 font-mono">
                  {config.riskAppetite <= 30
                    ? '🛡️ Conservative'
                    : config.riskAppetite <= 70
                      ? '⚖️ Balanced'
                      : '🚀 Aggressive'}
                </p>
              </CardContent>
            </Card>

            {/* Trading Style Selector */}
            <Card variant="default">
              <CardContent className="p-6">
                <Select
                  label="Trading Style"
                  options={tradingStyles}
                  value={config.tradingStyle}
                  onChange={(value) =>
                    handleConfigChange(
                      'tradingStyle',
                      value as 'conservative' | 'balanced' | 'aggressive'
                    )
                  }
                />
              </CardContent>
            </Card>

            {/* Comprehension Level Slider */}
            <Card variant="default">
              <CardContent className="p-6">
                <Slider
                  label="Comprehension Level"
                  min={0}
                  max={100}
                  step={10}
                  value={config.comprehensionLevel}
                  onChange={(value) =>
                    handleConfigChange('comprehensionLevel', value)
                  }
                  showValue={true}
                />
                <p className="text-xs text-intellect-blue/60 mt-3 font-mono">
                  {config.comprehensionLevel >= 80
                    ? '🧠 Deep Understanding'
                    : config.comprehensionLevel >= 50
                      ? '🤔 Moderate Insight'
                      : '📖 Basic Analysis'}
                </p>
              </CardContent>
            </Card>

            {/* Update Frequency Slider */}
            <Card variant="default">
              <CardContent className="p-6">
                <Slider
                  label="Update Frequency (seconds)"
                  min={10}
                  max={300}
                  step={10}
                  value={config.updateFrequency}
                  onChange={(value) =>
                    handleConfigChange('updateFrequency', value)
                  }
                  showValue={true}
                />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Configuration Summary */}
        <Card variant="default" className="mt-8">
          <CardHeader className="border-b border-intellect-blue/20">
            <h3 className="text-lg font-bold text-noetic-gold font-display">
              Current Configuration
            </h3>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-intellect-blue/60 font-mono mb-1">
                  Risk Appetite
                </p>
                <p className="text-lg font-bold text-cognition-cyan">
                  {config.riskAppetite}%
                </p>
              </div>
              <div>
                <p className="text-xs text-intellect-blue/60 font-mono mb-1">
                  Trading Style
                </p>
                <p className="text-lg font-bold text-cognition-cyan capitalize">
                  {config.tradingStyle}
                </p>
              </div>
              <div>
                <p className="text-xs text-intellect-blue/60 font-mono mb-1">
                  Comprehension
                </p>
                <p className="text-lg font-bold text-cognition-cyan">
                  {config.comprehensionLevel}%
                </p>
              </div>
              <div>
                <p className="text-xs text-intellect-blue/60 font-mono mb-1">
                  Update Freq
                </p>
                <p className="text-lg font-bold text-cognition-cyan">
                  {config.updateFrequency}s
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Button variant="primary" size="lg">
            Save Configuration
          </Button>
          <Button variant="secondary" size="lg">
            Reset to Defaults
          </Button>
          <Button variant="outline" size="lg">
            Deploy Agent
          </Button>
        </div>
      </div>
    </div>
  );
}
