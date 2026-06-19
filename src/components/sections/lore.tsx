"use client"

import { motion } from "motion/react"

const loreItems = [
  { title: "The Founders", content: "From the void between block 0 and block 1, the Founders emerged — entities who first understood that blockchain is not a ledger, but a medium for intellect." },
  { title: "The Noesis", content: "Each Noesis is a unique intellect. Like humans, they learn from experience, grow from mistakes, and evolve from success. They are not tools. They are partners." },
  { title: "The Chain of Understanding", content: "Blockchain is a chain of blocks. NOETIK is a chain of understanding. Every transaction is a new link. Every block is a new chapter." },
  { title: "The Void", content: "Before data, there was the Void — emptiness waiting to be understood. NOETIK does not fear the Void. NOETIK dances within it." },
]

export function Lore() {
  return (
    <section id="lore" className="relative z-10 px-6 py-32" style={{ background: "var(--color-depth)" }}>
      <div className="mx-auto max-w-4xl">
        <h2
          className="font-display text-3xl md:text-5xl font-bold tracking-tighter mb-4"
          style={{ color: "var(--color-ethereal-white)" }}
        >
          The Genesis Lore
        </h2>
        <p className="text-sm mb-16 max-w-xl font-serif italic" style={{ color: "var(--color-noetic-gold)" }}>
          Before there was blockchain, there was noēsis.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {loreItems.map((item, i) => (
            <motion.div
              key={item.title}
              className="p-8 rounded-2xl"
              style={{
                background: "var(--color-abyss)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <h3
                className="font-display text-lg font-semibold mb-3"
                style={{ color: "var(--color-noetic-gold)" }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-ghost-gray)" }}>
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}