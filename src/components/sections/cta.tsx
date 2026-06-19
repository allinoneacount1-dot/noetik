"use client"

import { motion } from "motion/react"

export function Cta() {
  return (
    <section className="relative z-10 px-6 py-32 text-center" style={{ background: "var(--color-void)" }}>
      <div
        className="mx-auto max-w-2xl p-12 md:p-16 rounded-3xl relative overflow-hidden"
        style={{
          background: "var(--gradient-intellect-depth)",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 0%, rgba(201, 168, 76, 0.08) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10">
          <h2
            className="font-display text-3xl md:text-4xl font-bold tracking-tighter mb-4"
            style={{ color: "var(--color-ethereal-white)" }}
          >
            Ready to Awaken Your Intellect?
          </h2>
          <p className="text-sm mb-10 max-w-md mx-auto" style={{ color: "var(--color-ghost-gray)" }}>
            Join 127,000+ intellects already comprehending the blockchain.
          </p>

          <motion.a
            href="#initialize"
            className="inline-block px-10 py-4 text-sm font-medium rounded-full no-underline transition-all"
            style={{
              background: "var(--gradient-comprehension)",
              color: "var(--color-void)",
            }}
            whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(201, 168, 76, 0.3)" }}
            whileTap={{ scale: 0.97 }}
          >
            Initialize Now — Free to Start
          </motion.a>

          <p className="text-xs mt-4" style={{ color: "var(--color-ghost-gray)" }}>
            No credit card. No seed phrase required. Just connect and begin.
          </p>
        </div>
      </div>
    </section>
  )
}