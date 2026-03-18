import ScrollReveal from "@/components/ScrollReveal";
import { CheckCircle } from "lucide-react";

const points = [
  "Estratégias personalizadas para cada negócio",
  "Equipa local que conhece o mercado",
  "Relatórios transparentes e mensuráveis",
  "Acompanhamento semanal dedicado",
];

const About = () => {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                Sobre <span className="text-gradient-gold font-bold">Nós</span>
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6">
                O Vosso <span className="text-gradient-gold">Braço Direito</span> de Performance
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base sm:text-lg">
                Na SalesGomes, tratamos o seu investimento como o nosso. Somos uma estrutura ágil, 
                próxima e implacável na análise de dados. <span className="text-foreground font-semibold">Nós</span> não 
                fazemos marketing genérico — construímos máquinas de crescimento à medida do seu negócio.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Sediados em Sintra, trabalhamos lado a lado com negócios em Lisboa e arredores. 
                A <span className="text-foreground font-semibold">nossa</span> missão é simples: transformar 
                cada euro investido em resultados tangíveis — sem jargão, sem promessas vazias, só ROI real.
              </p>
              <ul className="space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" strokeWidth={1.5} />
                    <span className="text-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative">
              <div className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm p-8 md:p-12 gold-glow">
                <div className="space-y-8">
                  <div>
                    <span className="text-5xl font-heading font-bold text-gradient-gold">150+</span>
                    <p className="text-muted-foreground mt-1">Negócios escalados</p>
                  </div>
                  <div className="h-px bg-border/50" />
                  <div>
                    <span className="text-5xl font-heading font-bold text-gradient-gold">4.8x</span>
                    <p className="text-muted-foreground mt-1">ROAS médio dos clientes</p>
                  </div>
                  <div className="h-px bg-border/50" />
                  <div>
                    <span className="text-5xl font-heading font-bold text-gradient-gold">98%</span>
                    <p className="text-muted-foreground mt-1">Taxa de retenção</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
