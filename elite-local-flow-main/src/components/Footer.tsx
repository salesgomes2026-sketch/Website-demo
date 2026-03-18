import { MapPin, Mail, Phone } from "lucide-react";
import logo from "@/assets/logo-salesgomes.png";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#">
              <img src={logo} alt="SalesGomes Marketing Digital" className="h-24 md:h-28 w-auto" />
            </a>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              Agência de Marketing Digital Premium em Sintra e Lisboa. 
              Focados em performance e ROI real.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#sobre" className="text-muted-foreground hover:text-primary transition-colors">Sobre Nós</a></li>
              <li><a href="#contacto" className="text-muted-foreground hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Areas de Atuação */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Áreas de Atuação</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Marketing Digital Sintra</a></li>
              <li><a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Marketing Digital Lisboa</a></li>
              <li><a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Google Ads Sintra</a></li>
              <li><a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">SEO Lisboa</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                Sintra, Lisboa, Portugal
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" strokeWidth={1.5} />
                info@salesgomes.pt
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" strokeWidth={1.5} />
                +351 912 345 678
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/30">
          <p className="text-sm text-muted-foreground text-center mb-6 italic">
            Estrategistas de Marketing Digital em Sintra e Lisboa. Atendimento presencial ou remoto.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SalesGomes. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            {["Instagram", "Facebook", "LinkedIn"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
                aria-label={s}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
