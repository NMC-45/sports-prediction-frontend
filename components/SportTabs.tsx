"use client";

import { useState } from "react";
import { SPORTS } from "@/lib/data";
import { SportSlug } from "@/lib/types";
import PredictionCard from "./PredictionCard";
import { Fixture } from "@/lib/types";

export default function SportTabs({
  fixtures,
  defaultSport = "football",
  title = "Upcoming fixtures",
  subtitle,
}: {
  fixtures: Fixture[];
  defaultSport?: SportSlug;
  title?: string;
  subtitle?: string;
}) {
  const [active, setActive] = useState<SportSlug | "all">(defaultSport);
  const filtered =
    active === "all" ? fixtures : fixtures.filter((f) => f.sport === active);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7">
        <div>
          <div className="chip bg-white/5 border border-white/10 text-white/60 mb-3">
            <span className="w-1 h-1 rounded-full bg-gold-400" />
            {subtitle ?? "Forecast horizon · 7 days"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Tab active={active === "all"} onClick={() => setActive("all")}>
            All
          </Tab>
          {SPORTS.map((s) => (
            <Tab
              key={s.slug}
              active={active === s.slug}
              onClick={() => setActive(s.slug)}
            >
              <span className="mr-1.5">{s.icon}</span>
              {s.name}
            </Tab>
          ))}
        </div>
      </header>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((f) => (
          <PredictionCard key={f.id} fixture={f} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full glass p-10 text-center text-white/50">
            No fixtures in this sport's window.
          </div>
        )}
      </div>
    </section>
  );
}

function Tab({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-2 rounded-xl text-sm border transition ${
        active
          ? "bg-gradient-to-b from-gold-400 to-gold-600 text-ink-950 border-transparent shadow-glow"
          : "border-white/10 text-white/70 hover:border-white/20 hover:bg-white/5"
      }`}
    >
      {children}
    </button>
  );
}
