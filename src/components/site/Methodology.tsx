import { Gauge, FileText, Link2, MousePointerClick, Globe2, Newspaper } from "lucide-react";

const pillars = [
  { n: "01", icon: Gauge, title: "Estrutura Técnico-Estrutural", desc: "Core Web Vitals, performance e crawlability impecáveis." },
  { n: "02", icon: FileText, title: "Conteúdo de Alta Qualidade", desc: "Mix informativo + transacional com intenção de busca real." },
  { n: "03", icon: Link2, title: "Autoridade Digital", desc: "Link Building white-hat e PR digital para crescer o domínio." },
  { n: "04", icon: MousePointerClick, title: "Usabilidade & UX", desc: "Experiência fluida que converte ranqueamento em receita." },
  { n: "05", icon: Globe2, title: "Geolocalização", desc: "Domínio local e regional com SEO geo-segmentado." },
  { n: "06", icon: Newspaper, title: "Conteúdos de Link Building", desc: "Conteúdos publicados em portais de alta autoridade para aumentar a relevância do domínio." },
];

export function Methodology() {
  return (
    <section id="metodologia" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Metodologia</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Os 6 pilares da <span className="text-brand">Revolução</span>.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Um sistema completo, validado em centenas de projetos, para transformar SEO em previsibilidade de receita.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map(({ n, icon: Icon, title, desc }, i) => (
            <div
              key={n}
              className={`glass glass-hover rounded-3xl p-7 ${i === 3 ? "md:col-start-1" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl font-extrabold text-brand/40">{n}</span>
                <Icon className="h-6 w-6 text-brand" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
