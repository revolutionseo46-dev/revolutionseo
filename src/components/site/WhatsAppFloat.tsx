import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [segmento, setSegmento] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá, meu nome é ${nome}, da empresa ${empresa} (segmento: ${segmento}). Gostaria de um orçamento. (mensagem enviada através do site).`;
    const url = `https://api.whatsapp.com/send?phone=5511962099420&text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setOpen(false);
    setNome("");
    setEmpresa("");
    setSegmento("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 rounded-2xl border border-border/60 bg-black/80 backdrop-blur-xl p-5 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <span className="font-display font-bold text-sm">Fale conosco no WhatsApp</span>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Nome</label>
              <input
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-border/40 px-3 py-2 text-sm focus:outline-none focus:border-brand"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Nome da empresa</label>
              <input
                required
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-border/40 px-3 py-2 text-sm focus:outline-none focus:border-brand"
                placeholder="Sua empresa"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Segmento</label>
              <input
                required
                value={segmento}
                onChange={(e) => setSegmento(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-border/40 px-3 py-2 text-sm focus:outline-none focus:border-brand"
                placeholder="Ex: E-commerce, Saúde, Tecnologia"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-green-500"
            >
              <Send className="h-4 w-4" />
              Enviar no WhatsApp
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-all hover:bg-green-500 hover:scale-105"
        aria-label="WhatsApp"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
