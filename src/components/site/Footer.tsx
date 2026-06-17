import { Instagram, Mail, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-revolution.png";

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.31a8.18 8.18 0 0 0 4.77 1.52V6.4a4.85 4.85 0 0 1-1.84-.31z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-black/40 pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <a href="#top" className="flex items-center gap-2">
            <img src={logo} alt="Revolution SEO" className="h-11 w-auto object-contain" />
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold tracking-tight text-lg">REVOLUTION</span>
              <span className="text-[8px] uppercase tracking-[0.15em] text-muted-foreground mt-0.5">Agência de SEO</span>
            </div>
          </a>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Estratégia de SEO e GEO focada em ROI. Colocamos sua marca no topo do Google e na
            resposta das IAs generativas.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href="https://instagram.com/revolution_seo" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="glass glass-hover inline-flex h-10 w-10 items-center justify-center rounded-xl">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://www.tiktok.com/@revolution.seo" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="glass glass-hover inline-flex h-10 w-10 items-center justify-center rounded-xl">
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm mb-4">Navegação</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/futuro-da-busca" className="hover:text-brand transition-colors">Futuro da Busca</Link></li>
            <li><Link to="/solucoes" className="hover:text-brand transition-colors">Soluções</Link></li>
            <li><Link to="/metodologia" className="hover:text-brand transition-colors">Metodologia</Link></li>
            <li><Link to="/resultados" className="hover:text-brand transition-colors">Resultados</Link></li>
            <li><Link to="/contato" className="hover:text-brand transition-colors">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm mb-4">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 text-brand mt-0.5" /> contato@revolutionseo.com.br</li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-brand mt-0.5" /> São Paulo • Brasil</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 mt-12 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-border/50 pt-6 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Revolution SEO. Todos os direitos reservados.</div>
        <div>Feito com estratégia, dados e um pouco de revolução.</div>
      </div>
    </footer>
  );
}
