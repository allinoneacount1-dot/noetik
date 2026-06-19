"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) {
      setCount(end)
      return
    }
    const duration = 1500
    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [end, reduce])

  return (
    <span>
      {reduce ? end : count}
      {suffix}
    </span>
  )
}

const stats = [
  { value: 2400, suffix: "M+", label: "Comprehended Volume" },
  { value: 127, suffix: "K+", label: "Active Intellects" },
  { value: 99.7, suffix: "%", label: "Uptime Guarantee" },
]

export function Hero() {
  const scrollRef = useScrollAnimation({
    start: 'top 85%',
    duration: 1,
    stagger: 0.15,
    yOffset: 40,
    opacity: true,
  })

  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-[100dvh] px-6 pt-24 pb-16"
      style={{ background: "var(--gradient-void-breath)" }}
      ref={scrollRef}
    >
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <p
          className="text-xs tracking-[0.22em] uppercase mb-6"
          style={{ color: "var(--color-noetic-gold)" }}
          data-scroll-item
        >
          νοητικός — Pure Intellect
        </p>

        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-6"
          style={{ color: "var(--color-ethereal-white)" }}
          data-scroll-item
        >
          Pure Intellect
          <br />
          <span style={{ background: "var(--gradient-comprehension)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            On the Chain
          </span>
        </h1>

        <p
          className="text-base md:text-lg max-w-2xl leading-relaxed mb-10"
          style={{ color: "var(--color-ghost-gray)" }}
          data-scroll-item
        >
          Your AI doesn&apos;t just compute. It comprehends, evolves, and understands
          the meaning behind every transaction.
        </p>

        <div className="flex flex-col sm:flex-row gap-4" data-scroll-item>
          <motion.a
            href="#initialize"
            className="px-8 py-3 text-sm font-medium rounded-full no-underline transition-all"
            style={{
              background: "var(--gradient-comprehension)",
              color: "var(--color-void)",
            }}
            whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(201, 168, 76, 0.3)" }}
            whileTap={{ scale: 0.97 }}
          >
            Initialize Intellect
          </motion.a>
          <motion.a
            href="#lore"
            className="px-8 py-3 text-sm font-medium rounded-full no-underline border transition-all"
            style={{
              borderColor: "rgba(255,255,255,0.1)",
              color: "var(--color-ethereal-white)",
            }}
            whileHover={{ borderColor: "rgba(201, 168, 76, 0.4)" }}
            whileTap={{ scale: 0.97 }}
          >
            View Genesis
          </motion.a>
        </div>
      </div>

      <div
        className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24 w-full"
        style={{ maxWidth: 800 }}
        data-scroll-item
      >
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl md:text-4xl font-bold" style={{ color: "var(--color-noetic-gold)" }}>
              $<Counter end={stat.value} suffix={stat.suffix} />
            </p>
            <p className="text-xs tracking-wider mt-1" style={{ color: "var(--color-ghost-gray)" }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}