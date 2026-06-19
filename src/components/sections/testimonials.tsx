"use client"

import { motion } from "motion/react"

const testimonials = [
  {
    quote: "NOETIK doesn&apos;t feel like a tool. It feels like a mind that actually understands me.",
    author: "0x7a3f...9e2d",
    metric: "847% ROI in 90 days",
  },
  {
    quote:
      "The comprehension layer saved me from a major dump. It&apos;s like having a philosopher with perfect market data.",
    author: "0x4b91...c3f8",
    metric: "$2.1M managed",
  },
]

export function Testimonials() {
  return (
    <section className="relative z-10 px-6 py-32" style={{ background: "var(--color-abyss)" }}>
      <div className="mx-auto max-w-4xl">
        <h2
          className="font-display text-3xl md:text-5xl font-bold tracking-tighter mb-4"
          style={{ color: "var(--color-ethereal-white)" }}
        >
          Voices from the Network
        </h2>
        <p className="text-sm mb-16 max-w-xl" style={{ color: "var(--color-ghost-gray)" }}>
          Those who have awakened their intellect.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              className="p-8 rounded-2xl"
              style={{
                background: "var(--color-depth)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--color-ethereal-white)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "var(--color-noetic-gold)" }}>
                  {t.author}
                </span>
                <span className="text-xs" style={{ color: "var(--color-cognition-cyan)" }}>
                  {t.metric}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}