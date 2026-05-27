import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

const links = [
  { href: "#geo", label: "Futuro da Busca" },
  { href: "#solucoes", label: "Soluções" },
  { href: "#metodologia", label: "Metodologia" },
  { href: "#resultados", label: "Resultados" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <div className="glass rounded-2xl flex items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-2 font-display font-extrabold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
              <Zap className="h-4 w-4" />
            </span>
            <span className="text-base">REVOLUTION<span className="text-brand">SEO</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">{l.label}</a>
            ))}
          </nav>
          <a
            href="#contato"
            className="hidden md:inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 hover:shadow-[0_0_30px_rgba(1,65,135,0.6)]"
          >
            Análise gratuita
          </a>
          <button
            aria-label="Menu"
            className="md:hidden text-foreground"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="glass mt-2 rounded-2xl p-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1 text-muted-foreground hover:text-foreground">
                  {l.label}
                </a>
              ))}
              <a href="#contato" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2.5 font-semibold text-white">
                Análise gratuita
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
