import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/351912345678"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar via WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,25%)] hover:bg-[hsl(142,70%,30%)] flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
    >
      <MessageCircle className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" strokeWidth={1.5} />
    </a>
  );
};

export default WhatsAppButton;
