import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import marceNeiroHero from "@/assets/pergolados/carpinteiro-bracos-frente.webp";

const HERO_IMAGE_WIDTH = 286;
const HERO_IMAGE_HEIGHT = 369;

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const whatsappPrints = [
    {
      src: "/prova1.jpg",
      alt: "Feedback cliente Valdir Carpintaria no WhatsApp"
    },
    {
      src: "/prova2.jpg",
      alt: "Feedback cliente Rogério Marceneiro no WhatsApp"
    },
    {
      src: "/prova3.jpg",
      alt: "Feedback cliente Marcos Estruturas no WhatsApp"
    }
  ];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? whatsappPrints.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === whatsappPrints.length - 1 ? 0 : prev + 1));
  };

  const scrollToOffers = () => {
    const offersSection = document.getElementById('ofertas');
    if (offersSection) {
      const offset = 80;
      const targetPosition = offersSection.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="pt-6 pb-12 md:pt-10 md:pb-16 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Imagem do marceneiro + Botão no topo */}
          <div className="text-center mb-6">
            <img 
              src={marceNeiroHero} 
              alt="Carpinteiro de braços cruzados" 
              width={HERO_IMAGE_WIDTH}
              height={HERO_IMAGE_HEIGHT}
              className="mx-auto h-[120px] md:h-[150px] w-auto -mb-1"
              loading="lazy"
              decoding="async"
            />
            <div className="relative group inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
              <button
                className="relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-500 text-white font-bold text-base md:text-lg py-4 md:py-5 px-6 md:px-10 rounded-2xl shadow-xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 border-2 border-green-400/50"
                onClick={scrollToOffers}
              >
                <span>QUERO OS 4 BÔNUS GRÁTIS 👉</span>
              </button>
            </div>
          </div>

          <div className="text-center space-y-2 mb-6">
            <h2 className="text-2xl md:text-4xl font-bold font-poppins bg-gradient-title-accent bg-clip-text text-transparent">
              💬 Quem usa na obra não larga mais:
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              Arraste ou clique nas setas para ver as mensagens 👇
            </p>
          </div>

          {/* Carrossel Compacto Mobile + Grid Desktop */}
          <div className="md:hidden relative max-w-[300px] mx-auto">
            <div className="rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-xl bg-card">
              <img
                src={whatsappPrints[currentIndex].src}
                alt={whatsappPrints[currentIndex].alt}
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Setas de navegação */}
            <button
              onClick={prevSlide}
              aria-label="Anterior"
              className="absolute -left-4 top-1/2 -translate-y-1/2 bg-black/80 text-white p-2 rounded-full shadow-lg border border-orange-500/40"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Próximo"
              className="absolute -right-4 top-1/2 -translate-y-1/2 bg-black/80 text-white p-2 rounded-full shadow-lg border border-orange-500/40"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bolinhas indicadoras */}
            <div className="flex justify-center gap-2 mt-3">
              {whatsappPrints.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? "w-6 bg-orange-500" : "w-2.5 bg-gray-400/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop: 3 colunas compactas */}
          <div className="hidden md:grid md:grid-cols-3 gap-4 items-start">
            {whatsappPrints.map((item, index) => (
              <div
                key={index}
                className="w-full max-w-[280px] mx-auto rounded-xl overflow-hidden border border-orange-500/30 shadow-lg bg-card"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto block"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center space-y-5">
            <div className="inline-flex items-center gap-3 bg-calm-green/10 rounded-full px-5 py-2.5 border border-calm-green/20">
              <span className="text-xl">🌟</span>
              <p className="text-xs md:text-sm font-semibold text-foreground">
                +645 clientes já pararam de perder tempo criando do zero
              </p>
            </div>

            <div>
              <button
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-500 text-white font-bold text-base md:text-lg py-4 md:py-5 px-8 md:px-10 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 border-2 border-green-400/50"
                onClick={scrollToOffers}
              >
                ACESSAR AGORA! 👉
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
