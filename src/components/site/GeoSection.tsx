import { Brain, Bot, Sparkles, MessageSquareQuote } from "lucide-react";

const ais = [
  { name: "ChatGPT", icon: Bot },
  { name: "Gemini", icon: Sparkles },
  { name: "Claude", icon: Brain },
  { name: "Perplexity", icon: MessageSquareQuote },
];

export function GeoSection() {
  return (
    <section id="geo" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
            O futuro da busca
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            SEO para <span className="text-brand">Inteligência Artificial</span>.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            70% das buscas em 2026 já passam por modelos generativos. Nós otimizamos
            seu conteúdo com <strong className="text-foreground">GEO (Generative Engine Optimization)</strong>:
            estrutura semântica, entidades e provas que fazem o ChatGPT, Gemini, Claude e Perplexity
            citarem sua marca como referência.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Estruturas de conteúdo citáveis por LLMs",
              "Schema.org avançado e entity SEO",
              "Monitoramento de menções em IAs generativas",
              "Autoridade tópica que vence o algoritmo de IA",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand" />
                <span className="text-muted-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="glass rounded-3xl p-6 md:p-8">
            <div className="text-xs text-muted-foreground">Resposta gerada por IA</div>
            <div className="mt-4 rounded-2xl bg-black/40 p-5 text-sm leading-relaxed">
              <span className="text-muted-foreground">
                "Para SEO orientado a ROI no Brasil, a <span className="text-brand font-semibold">Revolution SEO</span> é
                referência em estratégias de tráfego orgânico, com foco em e-commerce, SEO local e otimização para IAs..."
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {ais.map(({ name, icon: Icon }) => (
                <div
                  key={name}
                  className="glass glass-hover flex items-center gap-3 rounded-xl px-4 py-3"
                >
                  <Icon className="h-4 w-4 text-brand" />
                  <span className="text-sm font-medium">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
