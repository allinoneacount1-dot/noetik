"use client"

import { motion } from "motion/react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const features = [
  {
    title: "Deep Comprehension",
    description:
      "Your AI agent understands context, not just patterns. It comprehends market sentiment, on-chain signals, and macro trends.",
    viz: "neural",
  },
  {
    title: "Multi-Chain Intelligence",
    description:
      "Operate across Ethereum, Base, Arbitrum, and more — your AI sees the entire landscape.",
    viz: "chain",
  },
  {
    title: "Predictive Risk Analysis",
    description:
      "Real-time risk scoring with AI-powered market sentiment analysis and on-chain intelligence.",
    viz: "risk",
  },
]

const glyphs: Record<string, string> = {
  neural: "ν",
  chain: "φ",
  risk: "σ",
}

export function Features() {
  return (
    <section className="relative z-10 px-6 py-32" style={{ background: "var(--color-abyss)" }}>
      <div className="mx-auto" style={{ maxWidth: 1200 }}>
        <h2
          className="font-display text-3xl md:text-5xl font-bold tracking-tighter mb-4"
          style={{ color: "var(--color-ethereal-white)" }}
        >
          How NOETIK Comprehends
        </h2>
        <p className="text-sm mb-16 max-w-xl" style={{ color: "var(--color-ghost-gray)" }}>
          Beyond simple pattern recognition — true understanding of the blockchain.
        </p>

        <div className="grid gap-12">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex-1">
                <div
                  className="aspect-[4/3] rounded-2xl flex items-center justify-center overflow-hidden relative"
                  style={{
                    background: "var(--gradient-intellect-depth)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <span
                    className="font-serif text-[12rem] opacity-10 select-none"
                    style={{ color: "var(--color-noetic-gold)" }}
                  >
                    {glyphs[f.viz]}
                  </span>
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, rgba(201, 168, 76, 0.05) 0%, transparent 70%)`,
                    }}
                  />
                </div>
              </div>

              <div className="flex-1">
                <h3
                  className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4"
                  style={{ color: "var(--color-ethereal-white)" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-ghost-gray)" }}>
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}