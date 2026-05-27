import { TrendingUp, Trophy, Users } from "lucide-react";

const stats = [
  { value: "+180%", label: "Faturamento orgânico", sub: "Crescimento médio em 12 meses", icon: TrendingUp },
  { value: "5ª → 1ª", label: "Página em 4 meses", sub: "Salto médio em palavras-chave estratégicas", icon: Trophy },
  { value: "3x", label: "Mais leads locais", sub: "Aumento médio via SEO regional + GMB", icon: Users },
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
          {stats.map(({ value, label, sub, icon: Icon }) => (
            <div key={label} className="gradient-card glass rounded-3xl p-8 transition-transform hover:-translate-y-1">
              <Icon className="h-6 w-6 text-brand" />
              <div className="mt-6 font-display text-5xl md:text-6xl font-extrabold text-brand text-glow">
                {value}
              </div>
              <div className="mt-3 font-semibold">{label}</div>
              <div className="mt-1 text-sm text-muted-foreground">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
