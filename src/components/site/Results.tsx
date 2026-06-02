import { TrendingUp, Trophy, Users } from "lucide-react";

const stats = [
  { value: "+200%", label: "Faturamento orgânico", sub: "Crescimento médio em 12 meses", shortLabel: "Faturamento orgânico", icon: TrendingUp },
  { value: "5ª → 1ª", label: "Página em 2 a 3 meses", sub: "Salto médio em palavras-chave estratégicas", shortValue: "2 a 3 meses", shortLabel: "Top 1 no Google", icon: Trophy },
  { value: "10x", label: "Mais leads locais", sub: "Aumento médio via SEO regional + Google Business Profile", shortLabel: "Mais leads locais", icon: Users },
];

export function Results() {
  return (
    <section id="resultados" className="relative py-24 md:py-32 bg-black/30">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Resultados</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Números que provam a revolução.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {stats.map(({ value, label, sub, shortValue, shortLabel, icon: Icon }) => (
            <div key={label} className="gradient-card glass rounded-3xl p-8 transition-transform hover:-translate-y-1">
              <Icon className="h-6 w-6 text-brand" />
              {/* Desktop version */}
              <div className="mt-6 hidden md:block font-display text-5xl md:text-6xl font-extrabold text-brand text-glow">
                {value}
              </div>
              <div className="mt-3 hidden md:block font-semibold">{label}</div>
              <div className="mt-1 hidden md:block text-sm text-muted-foreground">{sub}</div>
              {/* Mobile short version */}
              <div className="mt-6 md:hidden font-display text-5xl font-extrabold text-brand text-glow">
                {shortValue ?? value}
              </div>
              <div className="mt-3 md:hidden font-semibold">{shortLabel ?? label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
