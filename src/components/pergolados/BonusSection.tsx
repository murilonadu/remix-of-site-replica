import { memo, useRef, useEffect, useState, useMemo } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import f72 from "@/assets/pergolados/ficha-72-frente.webp";
import f72s from "@/assets/pergolados/ficha-72-frente-700.webp";
import f72v from "@/assets/pergolados/ficha-72-verso.webp";
import f72vs from "@/assets/pergolados/ficha-72-verso-700.webp";
import f99 from "@/assets/pergolados/ficha-99-frente.webp";
import f99s from "@/assets/pergolados/ficha-99-frente-700.webp";
import f99v from "@/assets/pergolados/ficha-99-verso.webp";
import f99vs from "@/assets/pergolados/ficha-99-verso-700.webp";
import f103 from "@/assets/pergolados/ficha-103-frente.webp";
import f103s from "@/assets/pergolados/ficha-103-frente-700.webp";
import f103v from "@/assets/pergolados/ficha-103-verso.webp";
import f103vs from "@/assets/pergolados/ficha-103-verso-700.webp";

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
    { image: f72, small: f72s, alt: "Projeto 72: pergolado quadrado borboleta para jardim, ficha técnica com vistas, lista de materiais e dimensões" },
    { image: f72v, small: f72vs, alt: "Projeto 72: guia de montagem passo a passo, lista de corte e erros comuns" },
    { image: f99, small: f99s, alt: "Projeto 99: pergolado sobre laje com vidro laminado para terraço, ficha técnica" },
    { image: f99v, small: f99vs, alt: "Projeto 99: guia de montagem passo a passo, lista de corte e erros comuns" },
    { image: f103, small: f103s, alt: "Projeto 103: pergolado autoportante com policarbonato para entrada da casa, ficha técnica" },
    { image: f103v, small: f103vs, alt: "Projeto 103: guia de montagem passo a passo, lista de corte e erros comuns" },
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
                            srcSet={loadAll || index < 2 ? `${project.small} 700w, ${project.image} 1000w` : undefined}
                            sizes="(min-width: 1024px) 290px, (min-width: 768px) 430px, calc(100vw - 40px)"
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
