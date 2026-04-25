export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-ink-950/60">
      <div className="mx-auto max-w-7xl px-6 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div className="space-y-3">
          <div className="font-display text-xl">
            Apex<span className="text-gradient-gold">Predict</span>
          </div>
          <p className="text-white/55 leading-relaxed">
            Quant-grade prediction intelligence built for fans, analysts and
            traders. Calibrated across 4 sports.
          </p>
        </div>
        <FooterCol title="Platform" items={["Predictions", "Results", "Analysis", "Backtest"]} />
        <FooterCol title="Sports" items={["Football", "Basketball", "Tennis", "NFL"]} />
        <FooterCol title="Company" items={["Methodology", "Disclaimer", "Privacy", "Contact"]} />
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col md:flex-row gap-2 items-center justify-between text-xs text-white/40">
          <span>© {new Date().getFullYear()} ApexPredict — All forecasts are statistical estimates, not guarantees.</span>
          <span className="font-mono">model: apex-7b · calibration brier 0.18</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
        {title}
      </div>
      <ul className="space-y-2 text-white/70">
        {items.map((i) => (
          <li key={i} className="hover:text-white cursor-pointer transition">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
