import Link from "next/link";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/predictions", label: "Predictions" },
  { href: "/results", label: "Results" },
  { href: "/analysis", label: "Analysis" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-ink-950/70 border-b border-white/5">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl gold-border grid place-items-center shadow-glow">
            <span className="text-gradient-gold font-display text-lg">A</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg tracking-wide">
              Apex<span className="text-gradient-gold">Predict</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              Elite Sports Intelligence
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex chip bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulseSoft" />
            Live model v4.7
          </span>
          <Link href="/predictions" className="btn-primary text-sm">
            Today's Picks
          </Link>
        </div>
      </div>
    </header>
  );
}
