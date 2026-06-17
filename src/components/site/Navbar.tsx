import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-revolution.png";

const links = [
  { href: "/futuro-da-busca", label: "Futuro da Busca", type: "route" as const },
  { href: "/solucoes", label: "Soluções", type: "route" as const },
  { href: "/metodologia", label: "Metodologia", type: "route" as const },
  { href: "/resultados", label: "Resultados", type: "route" as const },
  { href: "/contato", label: "Contato", type: "route" as const },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <div className="glass rounded-2xl flex items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Revolution SEO" className="h-10 w-auto object-contain" />
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold tracking-tight text-base">REVOLUTION</span>
              <span className="text-[7px] uppercase tracking-[0.15em] text-muted-foreground mt-0.5">Agência de SEO</span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) =>
              l.type === "route" ? (
                <Link key={l.href} to={l.href} className="hover:text-foreground transition-colors">
                  {l.label}
                </Link>
              ) : (
                <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                  {l.label}
                </a>
              ),
            )}
          </nav>
          <Link
            to="/contato"
            className="hidden md:inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 hover:shadow-[0_0_30px_rgba(1,65,135,0.6)]"
          >
            Análise gratuita
          </Link>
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
              {links.map((l) =>
                l.type === "route" ? (
                  <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className="py-1 text-muted-foreground hover:text-foreground">
                    {l.label}
                  </Link>
                ) : (
                  <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1 text-muted-foreground hover:text-foreground">
                    {l.label}
                  </a>
                ),
              )}
              <Link to="/contato" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2.5 font-semibold text-white">
                Análise gratuita
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
