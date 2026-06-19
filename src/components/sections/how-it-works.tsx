"use client"

import { motion } from "motion/react"

const steps = [
  { num: "01", title: "Connect Wallet", desc: "Link your wallet to initialize your intellect." },
  { num: "02", title: "Configure Intellect", desc: "Set your risk appetite and goals." },
  { num: "03", title: "Evolve Together", desc: "Watch your AI develop its own strategy." },
]

export function HowItWorks() {
  return (
    <section className="relative z-10 px-6 py-32" style={{ background: "var(--color-void)" }}>
      <div className="mx-auto max-w-4xl">
        <h2
          className="font-display text-3xl md:text-5xl font-bold tracking-tighter mb-16 text-center"
          style={{ color: "var(--color-ethereal-white)" }}
        >
          The Genesis Protocol
        </h2>

        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-0 justify-between relative">
          <div
            className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px"
            style={{ background: "linear-gradient(90deg, rgba(201,168,76,0.5), rgba(0,212,170,0.5))" }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="flex flex-col items-center text-center relative z-10 flex-1 px-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{
                  background: "var(--gradient-comprehension)",
                  boxShadow: "0 0 20px rgba(201, 168, 76, 0.2)",
                }}
              >
                <span className="font-display text-lg font-bold" style={{ color: "var(--color-void)" }}>
                  {step.num}
                </span>
              </div>
              <h3
                className="font-display text-lg font-semibold mb-2"
                style={{ color: "var(--color-ethereal-white)" }}
              >
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed max-w-[200px]" style={{ color: "var(--color-ghost-gray)" }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}