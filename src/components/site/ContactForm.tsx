import { useState } from "react";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  whatsapp: z.string().trim().min(8, "WhatsApp inválido").max(20),
  company: z.string().trim().min(2, "Informe a empresa").max(120),
  city: z.string().trim().min(2, "Informe a cidade/estado").max(120),
  need: z.string().trim().min(5, "Conte qual a sua necessidade").max(600),
  revenue: z.string().min(1, "Selecione uma faixa"),
  channel: z.string().min(1, "Selecione um canal"),
});

const inputCls =
  "w-full rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-all focus:border-[#2b7dd6] focus:bg-white/[0.06] focus:ring-2 focus:ring-[#014187]/50";

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Verifique os campos");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Solicitação enviada! Nossa equipe entrará em contato em breve.");
      (e.target as HTMLFormElement).reset();
    }, 900);
  }

  return (
    <section id="contato" className="relative py-24 md:py-32">
      <div className="absolute inset-0 gradient-radial-brand pointer-events-none opacity-60" />
      <div className="relative mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Fale com a gente</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Pronto para a <span className="text-brand">Revolução?</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Receba uma análise gratuita do seu cenário de SEO em até 48h.
          </p>
        </div>

        <form onSubmit={onSubmit} className="glass mt-10 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Nome</label>
              <input name="name" className={inputCls + " mt-1.5"} placeholder="Seu nome completo" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">E-mail corporativo</label>
              <input name="email" type="email" className={inputCls + " mt-1.5"} placeholder="voce@empresa.com" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">WhatsApp</label>
              <input name="whatsapp" className={inputCls + " mt-1.5"} placeholder="(11) 90000-0000" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Empresa</label>
              <input name="company" className={inputCls + " mt-1.5"} placeholder="Nome da empresa" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Onde fica sua empresa?</label>
              <input name="city" className={inputCls + " mt-1.5"} placeholder="Cidade / Estado" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Faturamento anual</label>
              <select name="revenue" defaultValue="" className={inputCls + " mt-1.5 [&>option]:bg-background [&>option]:text-white"}>
                <option value="" disabled>Selecione...</option>
                <option>Até R$ 50 mil</option>
                <option>Até R$ 100 mil</option>
                <option>Até R$ 200 mil</option>
                <option>Até R$ 500 mil</option>
                <option>Até R$ 1 milhão</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Canal preferido</label>
              <select name="channel" defaultValue="" className={inputCls + " mt-1.5 [&>option]:bg-background [&>option]:text-white"}>
                <option value="" disabled>Selecione...</option>
                <option>WhatsApp</option>
                <option>E-mail</option>
                <option>Telefone</option>
                <option>Google Meet</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Qual a sua necessidade?</label>
            <textarea
              name="need"
              rows={4}
              className={inputCls + " mt-1.5 resize-none"}
              placeholder="Conte rapidamente o seu objetivo (ex: aumentar leads locais, escalar e-commerce, criar site novo...)"
            />
          </div>
          <button
            type="submit"
            type="submit"
            disabled={loading}
            className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 font-semibold text-white transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(1,65,135,0.7)] disabled:opacity-60"
          >
            {loading ? "Enviando..." : "Quero iniciar a Revolução"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Seus dados são tratados com segurança. Sem spam, sempre.
          </p>
        </form>
      </div>
    </section>
  );
}
