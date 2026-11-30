import { memo, useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import marcenieiroUpsell from "@/assets/marceneiro-upsell.png";

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
  onDecline: () => void;
  selectedPlan?: 'basic' | 'premium';
}
const redirectWithParams = (baseUrl: string) => {
  const currentParams = window.location.search;
  const separator = baseUrl.includes('?') ? '&' : '?';
  const finalUrl = currentParams ? `${baseUrl}${separator}${currentParams.substring(1)}` : baseUrl;
  window.location.href = finalUrl;
};


// Som da roleta: um "tec" a cada fatia que passa (acompanha a desaceleração) e um "plim" no final
const GIRO_TOTAL = 360 * 6 - 30;
const GIRO_MS = 4500;
const tocarSomRoleta = () => {
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const bez = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
    const tempos: number[] = [];
    let prox = 60;
    for (let i = 0; i <= 2000; i++) {
      const t = i / 2000, x = bez(t, 0.12, 0.1), y = bez(t, 0.75, 1);
      while (y * GIRO_TOTAL >= prox && prox <= GIRO_TOTAL) { tempos.push(x * GIRO_MS / 1000); prox += 60; }
    }
    const t0 = ctx.currentTime + 0.02;
    tempos.forEach((tt) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "square"; o.frequency.value = 1400;
      g.gain.setValueAtTime(0.0001, t0 + tt);
      g.gain.exponentialRampToValueAtTime(0.12, t0 + tt + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + tt + 0.04);
      o.connect(g).connect(ctx.destination); o.start(t0 + tt); o.stop(t0 + tt + 0.05);
    });
    const fim = t0 + GIRO_MS / 1000 + 0.05;
    [784, 1047, 1319].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      const st = fim + i * 0.11;
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.18, st + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.5);
      o.connect(g).connect(ctx.destination); o.start(st); o.stop(st + 0.55);
    });
    setTimeout(() => ctx.close(), GIRO_MS + 1500);
  } catch { /* sem som, segue normal */ }
};

const SEGMENTOS = [
  { t: "R$ 17", s: "PREMIUM", c1: "#16a34a", c2: "#15803d", tx: "#ffffff" },
  { t: "R$ 24,90", s: "PREMIUM", c1: "#fb923c", c2: "#ea580c", tx: "#ffffff" },
  { t: "5% OFF", s: "BÁSICO", c1: "#fef3c7", c2: "#fde68a", tx: "#7c2d12" },
  { t: "R$ 19,90", s: "PREMIUM", c1: "#f59e0b", c2: "#d97706", tx: "#ffffff" },
  { t: "TENTE", s: "DE NOVO", c1: "#fff7ed", c2: "#fed7aa", tx: "#7c2d12" },
  { t: "R$ 22,90", s: "PREMIUM", c1: "#ea580c", c2: "#c2410c", tx: "#ffffff" },
];
const Roleta = ({ rot }: { rot: number }) => {
  const n = SEGMENTOS.length, ang = 360 / n, r = 120, c = 130;
  const pt = (a: number, rr = r) => [c + rr * Math.cos((a - 90) * Math.PI / 180), c + rr * Math.sin((a - 90) * Math.PI / 180)];
  return (
    <div className="relative mx-auto" style={{ width: 260, height: 268 }}>
      <div className="absolute left-1/2 -translate-x-1/2 top-0 z-20" style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,.35))" }}>
        <svg width="34" height="40" viewBox="0 0 34 40"><path d="M17 40 L2 8 A15 15 0 1 1 32 8 Z" fill="#dc2626" stroke="#fff" strokeWidth="2.5" /><circle cx="17" cy="13" r="5" fill="#fff" /></svg>
      </div>
      <svg width="260" height="260" viewBox="0 0 260 260" className="absolute top-2 left-0" style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,.25))" }}>
        <defs>
          {SEGMENTOS.map((sg, i) => (
            <radialGradient key={i} id={`sg${i}`} cx="50%" cy="50%" r="60%"><stop offset="0%" stopColor={sg.c1} /><stop offset="100%" stopColor={sg.c2} /></radialGradient>
          ))}
          <linearGradient id="aro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fbbf24" /><stop offset="50%" stopColor="#b45309" /><stop offset="100%" stopColor="#fbbf24" /></linearGradient>
        </defs>
        <circle cx={c} cy={c} r={129} fill="url(#aro)" />
        <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: "130px 130px", transition: "transform 4.5s cubic-bezier(.12,.75,.1,1)" }}>
          {SEGMENTOS.map((sg, i) => {
            const [x0, y0] = pt(i * ang), [x1, y1] = pt((i + 1) * ang);
            return (
              <g key={i}>
                <path d={`M${c} ${c} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={`url(#sg${i})`} stroke="#fff" strokeWidth="2" />
                <g transform={`rotate(${i * ang + ang / 2} ${c} ${c})`}>
                  <text x={c} y={48} textAnchor="middle" fontSize="17" fontWeight="900" fill={sg.tx} fontFamily="inherit">{sg.t}</text>
                  <text x={c} y={64} textAnchor="middle" fontSize="10" fontWeight="800" fill={sg.tx} opacity=".85" fontFamily="inherit" letterSpacing="1">{sg.s}</text>
                </g>
              </g>
            );
          })}
        </g>
        {Array.from({ length: 18 }).map((_, i) => { const [x, y] = pt(i * 20, 125); return <circle key={i} cx={x} cy={y} r="3" fill={i % 2 ? "#fff7ed" : "#fde047"} />; })}
        <circle cx={c} cy={c} r="26" fill="url(#aro)" stroke="#fff" strokeWidth="3" />
        <text x={c} y={c + 8} textAnchor="middle" fontSize="22">👑</text>
      </svg>
    </div>
  );
};

const UpsellModal = ({
  isOpen,
  onClose,
  onAccept,
  onDecline,
  selectedPlan = 'basic'
}: UpsellModalProps) => {
  const handleAcceptClick = () => {
    if (selectedPlan === 'premium') {
      redirectWithParams("https://ggcheckout.app/checkout/v2/1TMlLGIlBL86oXifTspo");
    } else {
      redirectWithParams("https://ggcheckout.app/checkout/v2/wd9P6h8Tff6K2A1F2FFt");
    }
  };
  const handleDeclineClick = () => {
    if (selectedPlan === 'premium') {
      redirectWithParams("https://ggcheckout.app/checkout/v2/1TMlLGIlBL86oXifTspo");
    } else {
      redirectWithParams("https://ggcheckout.app/checkout/v2/tKt9vSrCBlVBoTUOW44e");
    }
  };

  const [etapa, setEtapa] = useState<'roleta' | 'girando' | 'ganhou'>('roleta');
  const [rot, setRot] = useState(0);
  useEffect(() => { if (isOpen) { setEtapa('roleta'); setRot(0); } }, [isOpen]);
  const girar = () => {
    if (etapa !== 'roleta') return;
    setEtapa('girando');
    tocarSomRoleta();
    setRot(GIRO_TOTAL);
    setTimeout(() => setEtapa('ganhou'), 4800);
  };

  // Se for pacote premium, redireciona direto sem modal
  if (selectedPlan === 'premium' && isOpen) {
    redirectWithParams("https://ggcheckout.app/checkout/v2/1TMlLGIlBL86oXifTspo");
    return null;
  }
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[94vw] max-w-[360px] max-h-[90vh] overflow-y-auto p-0 border-0 bg-white shadow-2xl rounded-xl [&>button]:text-gray-500 [&>button]:hover:text-gray-700">
        {etapa !== 'ganhou' ? (
        <div className="relative bg-white rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-2.5 px-3 text-center">
            <h2 className="text-base font-bold text-white">🎁 Espere! Você ganhou 1 giro grátis</h2>
          </div>
          <div className="p-4 space-y-3 bg-gradient-to-b from-orange-50 to-white">
            <p className="text-center text-sm text-gray-700">Gire a roleta e descubra o <span className="font-bold text-orange-600">desconto</span> que você ganhou no <span className="font-bold">Pacote Premium</span></p>
            <Roleta rot={rot} />
            <Button onClick={girar} disabled={etapa === 'girando'} className="w-full bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold text-base py-4 rounded-xl shadow-md disabled:opacity-100">
              {etapa === 'girando' ? 'GIRANDO... 🍀' : 'GIRAR A ROLETA 🎰'}
            </Button>
            <Button onClick={handleDeclineClick} size="sm" variant="ghost" className="w-full text-gray-400 hover:text-gray-600 py-2 rounded-xl text-xs">
              Não quero desconto, continuar com o básico
            </Button>
          </div>
        </div>
        ) : (
        <>
        {/* Main Light Card */}
        <div className="relative bg-white rounded-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-2.5 px-3 text-center">
            <h2 className="text-base font-bold text-white">
              🎉 PARABÉNS! Você ganhou 🎉
            </h2>
          </div>

          <div className="p-4 space-y-3">

            {/* Bonus highlight */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 p-[2px]">
              <div className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 rounded-lg p-3">
                {/* Header do pacote */}
                <div className="text-center mb-3">
                  <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                    👑 PACOTE PREMIUM
                  </div>
                  
                  {/* Destaque de preço */}
                  <div className="mt-2 bg-gradient-to-b from-[#2d4a3e] to-[#1a3028] rounded-lg py-3 px-4">
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/70">de</span>
                        <span className="text-lg text-white/80 line-through">R$ 29,90</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-amber-400">por apenas</span>
                        <span className="text-2xl font-black text-amber-400">R$ 17,00</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Itens inclusos */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 bg-white/80 rounded-md px-2 py-1.5 border border-orange-200">
                    <span>📐</span>
                    <span className="text-gray-700 flex-1 font-medium">300 Pergolados + Lista de Material</span>
                  </div>
                  
                  <div className="text-center">
                    <span className="inline-block bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      🎁 + 4 Bônus Exclusivos
                    </span>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-1.5 space-y-1 border border-green-200/50">
                    <div className="flex items-center gap-2 bg-white/90 rounded-md px-2 py-1">
                      <span>🎁</span>
                      <span className="text-gray-700 flex-1">50 Acabamentos de Alto Padrão</span>
                      <span className="text-green-500 line-through text-[10px]">R$ 37</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/90 rounded-md px-2 py-1">
                      <span>🎁</span>
                      <span className="text-gray-700 flex-1">Evitar Goteira e Madeira Podre</span>
                      <span className="text-green-500 line-through text-[10px]">R$ 29</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/90 rounded-md px-2 py-1">
                      <span>⭐</span>
                      <span className="text-gray-700 flex-1">Contrato Antifraude</span>
                      <span className="text-green-500 line-through text-[10px]">R$ 27</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/90 rounded-md px-2 py-1">
                      <span>📏</span>
                      <span className="text-gray-700 flex-1">Suporte VIP WhatsApp</span>
                      <span className="text-green-500 line-through text-[10px]">R$ 27</span>
                    </div>
                  </div>
                </div>
                
                {/* Total */}
                <div className="mt-2 pt-1.5 border-t border-orange-300/50 text-center">
                  <p className="text-xs text-gray-500">
                    Economia de <span className="text-green-600 font-bold">R$ 120</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Persuasion text */}
            <div className="text-center bg-orange-50 rounded-xl p-3 border border-orange-200">
              <p className="text-gray-700 text-sm">
                É pouco no preço… e <span className="text-orange-600 font-semibold">enorme na vantagem</span>.
              </p>
            </div>

            {/* Buttons */}
            <div className="space-y-2">
              <Button onClick={handleAcceptClick} size="default" className="w-full bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold text-base py-4 rounded-xl shadow-md animate-bounce">
                SIM, QUERO O PREMIUM POR R$ 17
              </Button>

              <Button onClick={handleDeclineClick} size="sm" variant="ghost" className="w-full text-gray-500 hover:text-gray-700 py-3 rounded-xl text-xs">
                Não, quero continuar com pacote básico
              </Button>
            </div>
          </div>
        </div>
        </>
        )}
      </DialogContent>
    </Dialog>;
};
export default UpsellModal;