import marceNeiroHero from "@/assets/pergolados/carpinteiro-bracos-frente.webp";

const HERO_IMAGE_WIDTH = 286;
const HERO_IMAGE_HEIGHT = 369;

const TestimonialsSection = () => {
  const whatsappPrints = [
    {
      src: "/prova1.jpg",
      alt: "Feedback cliente Valdir Carpintaria no WhatsApp"
    },
    {
      src: "/prova2.jpg",
      alt: "Feedback cliente Rogério Marceneiro no WhatsApp"
    }
  ];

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
    <section className="pt-8 pb-20 md:pt-12 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Imagem do marceneiro + Botão original animado no topo */}
          <div className="text-center mb-8">
            <img 
              src={marceNeiroHero} 
              alt="Carpinteiro de braços cruzados" 
              width={HERO_IMAGE_WIDTH}
              height={HERO_IMAGE_HEIGHT}
              className="mx-auto h-[140px] md:h-[170px] w-auto -mb-1"
              loading="lazy"
              decoding="async"
            />
            <div className="relative group inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
              <button
                className="relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-500 text-white font-bold text-lg md:text-xl py-6 md:py-8 px-8 md:px-12 rounded-2xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 border-2 border-green-400/50 animate-bounce"
                onClick={scrollToOffers}
              >
                <span className="flex items-center gap-3">
                  <span>GARANTIR OS BÔNUS GRÁTIS</span>
                </span>
              </button>
            </div>
          </div>

          <div className="text-center space-y-4 mb-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins bg-gradient-title-accent bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-all duration-500 cursor-default">
              💬 Depoimentos de quem já usa nossos projetos:
            </h2>
          </div>

          {/* 2 prints um em cima do outro em tamanho médio legível */}
          <div className="flex flex-col gap-5 max-w-[275px] md:max-w-[310px] mx-auto">
            {whatsappPrints.map((item, index) => (
              <div
                key={index}
                className="w-full rounded-xl overflow-hidden border-2 border-orange-500/30 shadow-lg bg-card transition-transform duration-300 hover:scale-[1.02]"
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

          <div className="mt-12 text-center space-y-8">
            <div className="inline-flex items-center gap-4 bg-calm-green/10 rounded-full px-8 py-4 border border-calm-green/20">
              <span className="text-2xl">🌟</span>
              <div className="text-left">
                <p className="font-semibold text-foreground">Mais de 645 clientes já pararam de perder tempo criando do zero</p>
              </div>
            </div>

            {/* Botão original animado no final */}
            <div className="relative group inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
              <button
                className="relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-500 text-white font-bold text-lg md:text-xl py-6 md:py-8 px-8 md:px-12 rounded-2xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 border-2 border-green-400/50 animate-bounce"
                onClick={scrollToOffers}
              >
                <span className="flex items-center gap-3">
                  <span>ACESSAR AGORA!</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
