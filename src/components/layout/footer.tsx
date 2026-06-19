export function Footer() {
  return (
    <footer className="relative z-10 px-6 py-16" style={{ background: "var(--color-void)" }}>
      <div className="mx-auto flex flex-col md:flex-row items-center justify-between gap-8" style={{ maxWidth: 1400 }}>
        <div className="flex items-center gap-2">
          <span
            className="font-display text-lg tracking-tight"
            style={{ color: "var(--color-noetic-gold)" }}
          >
            NOETIK
          </span>
          <span className="text-xs" style={{ color: "var(--color-ghost-gray)" }}>
            &mdash; Pure Intellect on the Chain
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs" style={{ color: "var(--color-ghost-gray)" }}>
          <span>&copy; 2025 NOETIK</span>
          <a href="#" className="hover:underline no-underline" style={{ color: "inherit" }}>
            Docs
          </a>
          <a href="#" className="hover:underline no-underline" style={{ color: "inherit" }}>
            GitHub
          </a>
          <a href="#" className="hover:underline no-underline" style={{ color: "inherit" }}>
            Discord
          </a>
          <a href="#" className="hover:underline no-underline" style={{ color: "inherit" }}>
            Twitter/X
          </a>
        </div>
      </div>
    </footer>
  )
}