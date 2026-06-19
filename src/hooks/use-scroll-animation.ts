'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollAnimationConfig {
  trigger?: string | Element;
  start?: string;
  end?: string;
  duration?: number;
  delay?: number;
  stagger?: number;
  yOffset?: number;
  opacity?: boolean;
  scale?: boolean;
  rotationY?: number;
}

export function useScrollAnimation(config: ScrollAnimationConfig = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    start = 'top 80%',
    end = 'top 50%',
    duration = 0.8,
    delay = 0,
    stagger = 0.1,
    yOffset = 30,
    opacity = true,
    scale = false,
    rotationY = 0,
  } = config;

  useEffect(() => {
    if (!containerRef.current) return;

    const children = containerRef.current.querySelectorAll('[data-scroll-item]');
    if (children.length === 0) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start,
        end,
        scrub: false,
        markers: false,
      },
    });

    children.forEach((child, index) => {
      const childElement = child as HTMLElement;
      
      // Set initial state
      gsap.set(childElement, {
        y: opacity ? yOffset : 0,
        opacity: opacity ? 0 : 1,
        ...(scale && { scale: 0.95 }),
        ...(rotationY !== 0 && { rotationY }),
      });

      // Animate to final state
      tl.to(
        childElement,
        {
          y: 0,
          opacity: 1,
          ...(scale && { scale: 1 }),
          ...(rotationY !== 0 && { rotationY: 0 }),
          duration,
          ease: 'power2.out',
        },
        delay + index * stagger
      );
    });

    return () => {
      tl.kill();
    };
  }, [start, end, duration, delay, stagger, yOffset, opacity, scale, rotationY]);

  return containerRef;
}

export function useParallaxScroll(speed: number = 0.5) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        scrub: 1,
        markers: false,
      },
      y: window.innerHeight * speed,
      ease: 'none',
    });

    return () => {
      const st = ScrollTrigger.getById(containerRef.current?.id || '');
      if (st) st.kill();
    };
  }, [speed]);

  return containerRef;
}
