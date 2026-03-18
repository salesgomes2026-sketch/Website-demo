import ScrollReveal from "@/components/ScrollReveal";
import {
  MapPin,
  Share2,
  ShoppingBag,
  BarChart3,
  Target,
  Globe,
  Search,
} from "lucide-react";

const services = [
  { icon: MapPin, title: "Marketing para Negócios Locais", desc: "Atraímos clientes da sua zona com campanhas hiperlocais que geram visitas reais e vendas mensuráveis." },
  { icon: Share2, title: "Redes Sociais", desc: "Criamos conteúdo estratégico que constrói comunidade e transforma seguidores em clientes fiéis." },
  { icon: ShoppingBag, title: "Google Marketplace", desc: "Posicionamos os seus produtos no topo das pesquisas de compra, garantindo visibilidade e conversões directas." },
  { icon: BarChart3, title: "Google Ads", desc: "Campanhas cirúrgicas com otimização diária para extrair o máximo retorno de cada euro investido." },
  { icon: Target, title: "Meta Ads", desc: "Anúncios no Facebook e Instagram que convertem audiências frias em clientes pagantes com ROI comprovado." },
  { icon: Globe, title: "Websites & Landing Pages", desc: "Páginas de alta performance, desenhadas para converter visitantes em leads qualificados e vendas." },
  { icon: Search, title: "SEO & SEM", desc: "Dominamos o topo do Google com estratégias orgânicas e pagas que trazem tráfego qualificado constante." },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 md:py-32">
      <div className="container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              O Que Fazemos
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
              Serviços de <span className="text-gradient-gold">Performance</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.08}>
              <div className="group relative rounded-2xl border border-primary/5 bg-card/40 backdrop-blur-sm p-6 hover:border-primary/40 transition-all duration-500 h-full hover:gold-glow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
