"use client"

import { motion } from "motion/react"
import { useState } from "react"
import { List, X } from "@phosphor-icons/react"

const navItems = [
  { label: "Genesis", href: "#genesis" },
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Lore", href: "#lore" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-40" style={{ height: 64 }}>
      <div className="mx-auto flex h-full items-center justify-between px-6" style={{ maxWidth: 1400 }}>
        <a href="/" className="flex items-center gap-2 no-underline">
          <span
            className="font-display text-xl tracking-tight"
            style={{ color: "var(--color-noetic-gold)" }}
          >
            NOETIK
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide transition-colors no-underline"
              style={{ color: "var(--color-ghost-gray)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-ethereal-white)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-ghost-gray)")}
            >
              {item.label}
            </a>
          ))}
          <motion.a
            href="#initialize"
            className="px-5 py-2 text-sm font-medium rounded-full no-underline transition-all"
            style={{
              background: "var(--gradient-comprehension)",
              color: "var(--color-void)",
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Initialize Intellect
          </motion.a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <List size={24} />}
        </button>
      </div>

      {open && (
        <motion.div
          className="md:hidden fixed inset-x-0 flex flex-col items-center gap-6 py-8"
          style={{ top: 64, background: "var(--color-abyss)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide no-underline"
              style={{ color: "var(--color-ghost-gray)" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#initialize"
            className="px-6 py-2 text-sm font-medium rounded-full no-underline"
            style={{
              background: "var(--gradient-comprehension)",
              color: "var(--color-void)",
            }}
            onClick={() => setOpen(false)}
          >
            Initialize Intellect
          </a>
        </motion.div>
      )}
    </nav>
  )
}