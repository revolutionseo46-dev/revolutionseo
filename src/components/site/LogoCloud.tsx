const logos = [
  "CHATGPT", "GEMINI", "PERPLEXITY", "CLAUDE", "GROK", "COPILOT", "GOOGLE AI OVERVIEW", "BING SEARCH", "OPENAI BOT", "ANTHROPIC",
];

export function LogoCloud() {
  return (
    <section className="border-y border-border/60 bg-black/30 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
          TECNOLOGIAS E ECOSSISTEMAS MONITORADOS
        </p>
        <div className="relative mt-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0b] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0b] to-transparent z-10" />
          <div className="flex w-max marquee-track">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={i}
                className="mx-8 font-display text-xl font-bold tracking-widest text-muted-foreground/60 transition-colors hover:text-brand"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
