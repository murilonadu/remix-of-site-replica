import { memo, useRef, useEffect, useState, useMemo } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import p1 from "@/assets/pergolados/ficha-tecnica-01.webp";
import p2 from "@/assets/pergolados/ficha-tecnica-02.webp";
import p3 from "@/assets/pergolados/ficha-tecnica-03.webp";
import p4 from "@/assets/pergolados/ficha-tecnica-04.webp";
import p5 from "@/assets/pergolados/ficha-tecnica-05.webp";
import passoBalanco from "@/assets/pergolados/carrossel-passo-a-passo-balanco.webp";
import organizacao from "@/assets/pergolados/carrossel-organizacao.webp";
import passoAPasso from "@/assets/pergolados/carrossel-passo-a-passo.webp";

const PROJECT_IMAGE_WIDTH = 1000;
const PROJECT_IMAGE_HEIGHT = 1414;

const BonusSection = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  // Só baixa as fichas 3 a 12 quando o carrossel estiver chegando na tela,
  // para não disputar banda com a imagem principal e o vídeo no topo.
  const [loadAll, setLoadAll] = useState(false);

  const autoplayPlugin = useMemo(() => Autoplay({ delay: 1400, stopOnInteraction: false }), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          autoplayPlugin.play();
        } else {
          autoplayPlugin.stop();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadAll(true);
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    near.observe(el);
    return () => {
      observer.disconnect();
      near.disconnect();
    };
  }, [autoplayPlugin]);

  const projects = [
    { image: p1, alt: "Projeto 01: pergolado moderno com cobertura em policarbonato, ficha técnica" },
    { image: organizacao, alt: "Pack completo organizado por ambiente e por tipo de estrutura, com acesso imediato no Drive" },
    { image: p2, alt: "Projeto 02: pergolado autoportante de jardim com brises e forro de bambu, ficha técnica" },
    { image: passoAPasso, alt: "Guia prático: passo a passo da construção do pergolado em 6 etapas" },
    { image: p3, alt: "Projeto 03: pergolado suspenso em balanço para garagem, ficha técnica" },
    { image: passoBalanco, alt: "Guia prático 02: passo a passo do pergolado em balanço com tirantes metálicos" },
    { image: p4, alt: "Projeto 04: pergolado de canto em L para área gourmet e churrasqueira, ficha técnica" },
    { image: p5, alt: "Projeto 05: pergolado de madeira para deck e piscina, ficha técnica" },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins bg-gradient-title-glow bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-all duration-500 cursor-default">
              VEJA COMO OS PROJETOS VÊM MASTIGADOS PRA VOCÊ 👇🏻
            </h2>
          </div>

          <div className="mt-16">
            <div className="relative max-w-4xl mx-auto">
              <Carousel
                plugins={[autoplayPlugin]}
                opts={{ align: "start", loop: true }}
                className="w-full"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {projects.map((project, index) => (
                    <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <div className="rounded-xl overflow-hidden border-[3px] border-[#C08A57] bg-[#C08A57] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                          <img
                            src={loadAll || index < 2 ? project.image : undefined}
                            alt={project.alt}
                            width={PROJECT_IMAGE_WIDTH}
                            height={PROJECT_IMAGE_HEIGHT}
                            className="w-full h-auto aspect-[1000/1414] object-contain bg-[#FFF9F0]"
                            loading={loadAll ? "eager" : "lazy"}
                            decoding="async"
                          />
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

BonusSection.displayName = "BonusSection";

export default BonusSection;
