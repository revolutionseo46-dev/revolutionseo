import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="absolute inset-0 gradient-radial-brand pointer-events-none" />
      <div className="absolute inset-0 -z-10 opacity-[0.04]" style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse at center, black, transparent 70%)",
      }} />
      <div className="relative mx-auto max-w-6xl px-4 text-center">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-brand" />
          SEO + GEO • Otimização para Google & IAs
        </div>
        <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          REVOLUTION SEO:
          <br />
          <span className="bg-gradient-to-r from-white via-[#7fb1ec] to-[#2b7dd6] bg-clip-text text-transparent text-glow">
            A revolução do tráfego orgânico.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
          Colocamos sua empresa no topo do Google e na resposta das IAs (ChatGPT, Gemini, Claude).
          Estratégia de SEO focada em ROI e faturamento previsível.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contato"
            className="group inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3.5 font-semibold text-white transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(1,65,135,0.7)]"
          >
            Solicitar Análise Gratuita
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/metodologia" className="rounded-2xl glass glass-hover px-6 py-3.5 font-semibold">
            Ver metodologia
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-3 max-w-2xl mx-auto gap-4 text-sm">
          {[
            ["200%", "Faturamento orgânico"],
            ["1 a 2 meses", "Top 1 no Google"],
            ["10x", "Mais leads locais"],
          ].map(([k, v]) => (
            <div key={k} className="glass rounded-2xl px-3 py-4">
              <div className="font-display text-2xl font-extrabold text-brand">{k}</div>
              <div className="text-xs text-muted-foreground mt-1">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
