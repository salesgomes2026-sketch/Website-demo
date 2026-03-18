import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Send } from "lucide-react";

const serviceOptions = [
  "Marketing Local",
  "Redes Sociais",
  "Google Marketplace",
  "Google Ads",
  "Meta Ads",
  "Websites & Landing Pages",
  "SEO & SEM",
];

const LeadForm = () => {
  const [budget, setBudget] = useState([500]);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Pedido enviado com sucesso! Entraremos em contacto em breve.");
      (e.target as HTMLFormElement).reset();
      setBudget([500]);
    }, 1200);
  };

  return (
    <section id="contacto" className="py-24 md:py-32">
      <div className="container max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Contacto
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
              Inicie a sua <span className="text-gradient-gold">Escalada Hoje</span>
            </h2>
            <p className="text-muted-foreground mt-4">
              Preencha o formulário e receba um diagnóstico gratuito personalizado do seu negócio.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm p-6 md:p-10 gold-glow space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Nome</label>
                <Input
                  required
                  placeholder="O seu nome"
                  className="bg-secondary/50 border-border/50 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Empresa</label>
                <Input
                  required
                  placeholder="Nome da empresa"
                  className="bg-secondary/50 border-border/50 focus:border-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input
                required
                type="email"
                placeholder="email@exemplo.pt"
                className="bg-secondary/50 border-border/50 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Serviço Pretendido</label>
              <Select>
                <SelectTrigger className="bg-secondary/50 border-border/50 focus:border-primary">
                  <SelectValue placeholder="Selecione um serviço" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Orçamento Mensal: <span className="text-primary font-bold">{budget[0]}€</span>
              </label>
              <Slider
                value={budget}
                onValueChange={setBudget}
                min={100}
                max={5000}
                step={100}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>100€</span>
                <span>5.000€</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Mensagem</label>
              <Textarea
                placeholder="Conte-nos sobre o seu negócio e objetivos..."
                rows={4}
                className="bg-secondary/50 border-border/50 focus:border-primary resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={sending}
              className="w-full bg-primary text-primary-foreground hover:bg-gold-light font-black text-lg py-7 gold-glow-strong hover:gold-glow-strong group transition-all duration-300 hover:scale-[1.02] shadow-[0_0_40px_hsl(43_72%_52%/0.3)] hover:shadow-[0_0_60px_hsl(43_72%_52%/0.5)]"
            >
              {sending ? "A enviar..." : "Enviar Pedido de Diagnóstico"}
              {!sending && <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />}
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default LeadForm;
