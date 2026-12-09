import { memo } from "react";

/** Faixa de aviso "Oferta de Natal" que fica presa no topo enquanto a pessoa rola a página. */
const FLOCOS = [
  { l: "4%", d: "0s", s: 7 }, { l: "14%", d: "1.6s", s: 5 }, { l: "27%", d: "0.8s", s: 6 },
  { l: "41%", d: "2.4s", s: 4 }, { l: "58%", d: "1.1s", s: 6 }, { l: "71%", d: "0.3s", s: 5 },
  { l: "83%", d: "2s", s: 7 }, { l: "94%", d: "1.3s", s: 5 },
];

const ChristmasBanner = memo(() => (
  <>
  {/* espaço reservado para a faixa fixa não cobrir o topo da página */}
  <div className="h-[46px] md:h-[52px]" aria-hidden="true" />
  <div className="fixed top-0 left-0 right-0 z-50 w-full overflow-hidden" role="status" aria-label="Oferta de Natal">
    <div className="relative bg-[linear-gradient(90deg,#8E0E16_0%,#C8161F_35%,#D91E27_50%,#C8161F_65%,#8E0E16_100%)] shadow-[0_4px_14px_rgba(120,10,15,0.45)]">
      {/* neve caindo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {FLOCOS.map((f, i) => (
          <span
            key={i}
            className="xmas-flake absolute -top-2 rounded-full bg-white/80"
            style={{ left: f.l, width: f.s, height: f.s, animationDelay: f.d }}
          />
        ))}
      </div>

      <div className="relative flex items-center justify-center gap-2 md:gap-3 px-3 h-[43px] md:h-[49px]">
        <span className="text-lg md:text-2xl xmas-swing" aria-hidden="true">🎄</span>
        <p className="font-poppins whitespace-nowrap text-white text-[13px] md:text-base leading-tight text-center">
          <span className="font-extrabold tracking-wide text-[#FFD54A] drop-shadow-[0_1px_0_rgba(0,0,0,0.35)]">OFERTA DE NATAL</span>
          <span className="mx-1.5 text-white/70">•</span>
          <span className="font-semibold">Aproveite<span className="hidden sm:inline"> o preço especial de fim de ano</span>!</span>
        </p>
        <span className="text-lg md:text-2xl xmas-swing [animation-delay:0.6s]" aria-hidden="true">🎁</span>
      </div>

      {/* faixa dourada embaixo */}
      <div className="h-[3px] bg-[linear-gradient(90deg,#B8860B,#FFE08A,#D4A017,#FFE08A,#B8860B)]" />
    </div>
  </div>
  </>
));

ChristmasBanner.displayName = "ChristmasBanner";

export default ChristmasBanner;
