import { memo } from "react";
import projetosGrid from "@/assets/pergolados/pergolados-grade.webp";
import projetosGridSm from "@/assets/pergolados/pergolados-grade-800.webp";

const AMBIENTES = ["Lateral da casa", "Varanda", "Deck e piscina", "Jardim", "Quintal", "Garagem"];

const ITENS = [
  { n: 1, t: "Desenho com medidas", d: "O pergolado pronto, com altura, largura, pilar, viga e caimento marcados." },
  { n: 2, t: "Lista de material", d: "Quantidade, bitola e comprimento de cada peça. É só levar na loja." },
  { n: 3, t: "Montagem em 6 passos", d: "Da base ao acabamento, com o desenho de cada etapa." },
  { n: 4, t: "Erro comum x como fazer certo", d: "O que dá goteira e retrabalho, e como evitar." },
  { n: 5, t: "No verso: prancha técnica", d: "Vista frontal, corte e os encaixes da base, da viga e do caibro." },
];

// Fixed dimensions to prevent CLS
const PROJETOS_IMAGE_WIDTH = 1080;
const PROJETOS_IMAGE_HEIGHT = 846;
import capaAcabamentos from "@/assets/pergolados/bonus-capa-acabamentos.webp";
import capaGoteira from "@/assets/pergolados/bonus-capa-goteira.webp";
import capaContrato from "@/assets/pergolados/bonus-capa-contrato.webp";
import capaPlanilha from "@/assets/pergolados/bonus-capa-planilha.webp";

const BONUS = [
  { capa: capaAcabamentos, titulo: "50 Acabamentos de Alto Padrão", de: "R$ 37,00",
    texto: <>O carpinteiro comum entrega o pergolado cru. O profissional usa acabamento de alto padrão e <b>cobra o DOBRO</b>. Você vai parar de entregar "pergolado de fundo de quintal" pra vender <b>"área gourmet de rico"</b>.</> },
  { capa: capaGoteira, titulo: "Como Evitar Goteira, Madeira Empenada e Podre", de: "R$ 29,00",
    texto: <>Chega de ser o cara que o cliente chama 1 mês depois puto da vida pra consertar infiltração. <b>O teu nome tá em jogo.</b> Esse guia é o teu <b>seguro contra o retrabalho</b>.</> },
  { capa: capaContrato, titulo: "Contrato Antifraude para Evitar Calote", de: "R$ 27,00",
    texto: <>Quem trabalha sem contrato é escravo de otário. Aqui você <b>corta o mal pela raiz</b>: um modelo de contrato que o cliente assina e <b>não te dá calote no final da obra</b>.</> },
  { capa: capaPlanilha, titulo: "Planilha de Orçamento Pronta", de: "R$ 47,00",
    texto: <>Chega de orçar no chute e descobrir no fim da obra que trabalhou de graça. É só <b>colocar as medidas</b> que a planilha te dá <b>o material e os gastos na hora</b>. Você passa o preço pro cliente sabendo exatamente quanto vai lucrar.</> },
];

const BonusExplicados = () => (
  <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#FFF6EA_0%,#FFE6C7_100%)] border-2 border-[#F3B670] shadow-[0_10px_30px_rgba(224,122,31,0.18)] px-4 pt-7 pb-6 md:px-8 md:pt-9">
    <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#F7A21B]/25 blur-2xl pointer-events-none" />
    <div className="relative text-center">
      <p className="text-3xl">🎁</p>
      <h3 className="mt-1 text-xl md:text-3xl font-extrabold font-poppins text-[#5A3416] leading-tight">OS BÔNUS ABAIXO SÃO <span className="text-[#E07A1F]">EXCLUSIVOS DO PACOTE PREMIUM</span></h3>
      <span className="mt-3 inline-block bg-gradient-to-r from-[#F7A21B] to-[#E0570F] text-white text-sm md:text-base font-extrabold px-4 py-1.5 rounded-full shadow-[0_3px_0_#B8470A] -rotate-1">R$ 140 EM BÔNUS</span>
    </div>
    <div className="relative mt-6 space-y-3">
      {BONUS.map((b) => (
        <div key={b.titulo} className="flex gap-3.5 items-center bg-white rounded-2xl border border-[#F1D7B8] p-3 shadow-[0_3px_10px_rgba(90,52,22,0.08)]">
          <img src={b.capa} alt={b.titulo} width={260} height={316} loading="lazy" decoding="async" className="w-[78px] md:w-[96px] h-auto flex-none drop-shadow-md -rotate-2" />
          <div className="min-w-0">
            <p className="font-extrabold font-poppins text-[#5A3416] text-[15px] md:text-lg leading-tight">{b.titulo}</p>
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <span className="text-[#C8322B] text-sm font-bold line-through">Valor: {b.de}</span>
              <span className="bg-[#2F7D3A] text-white text-xs font-extrabold px-2.5 py-1 rounded-full">✓ GRÁTIS</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="relative mt-5 text-center">
      <p className="text-[#7a5533] text-sm">Valor total dos bônus: <span className="line-through text-[#C8322B] font-bold">R$ 140</span></p>
      <p className="text-[#5A3416] text-lg md:text-xl font-extrabold font-poppins">Hoje: <span className="text-[#2F7D3A]">R$ 0</span> levando o Premium</p>
    </div>
  </div>
);


const ContentSection = memo(() => {
  return (
    <section className="pb-8 md:pb-12 bg-muted/30">
      <div className="bg-[linear-gradient(180deg,#FBE3C6_0%,#FFF1E0_55%,rgba(255,248,240,0)_100%)] pt-10 md:pt-14 pb-6">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins bg-gradient-title-primary bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-all duration-500 cursor-default pb-6 md:pb-8">
              📘 Cada projeto vem assim:
            </h2>

            <ul className="mt-2 max-w-xl mx-auto text-left space-y-2">
              {[
                ["Tudo organizado por ambiente:", " varanda, área gourmet, garagem, piscina..."],
                ["Consulta rápida por tipo de projeto", " (encostado, vazado, cobertura...)"],
                ["Ficha técnica na mão:", " vista frontal, lateral e caimento com medidas exatas."],
                ["Consulta rápida (tipo um manual):", " não perde tempo procurando."],
                ["Lista de material completa:", " viga, caibro, pilar, quantidade e bitola."],
              ].map(([b, r]) => (
                <li key={b} className="flex items-center gap-2.5 rounded-xl border border-[#E7C9A3] bg-white/60 px-3 py-2">
                  <span className="flex-none w-5 h-5 rounded-full bg-gradient-to-br from-[#F7A21B] to-[#E0570F] flex items-center justify-center">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <span className="text-[13px] md:text-[15px] text-[#6b4a2b] leading-snug"><b className="font-extrabold text-[#5A3416]">{b}</b>{r}</span>
                </li>
              ))}
            </ul>

            {/* Como funciona na prática */}
            <div className="mt-10 max-w-xl mx-auto text-left">
              <h3 className="text-center text-xl md:text-2xl font-extrabold font-poppins text-[#5A3416] leading-tight">COMO FUNCIONA <span className="text-[#E07A1F]">NA PRÁTICA</span></h3>
              <p className="text-center text-[13px] text-[#8a6a4b] mt-1">Toque em cada passo para ver os detalhes 👇</p>
              <ol className="mt-4 space-y-2.5">
                {[
                  ["Mostre o catálogo pronto pro cliente:", " Abra os 300 modelos separados por ambiente (Varanda, Gourmet, Piscina, Garagem) na tela do celular. O cliente escolhe na hora e para de pedir desconto."],
                  ["Mande a lista pronta pro depósito:", " Cada projeto já vem com a bitola, o comprimento e a quantidade exata de madeira. Você nunca mais compra material sobrando ou faltando."],
                  ["Monte rápido seguindo o guia:", " Desenho de cada etapa, encaixe e caimento. Você entrega a obra na metade do tempo e já pula pro próximo serviço."],
                  ["Blinde seu lucro contra retrabalho:", " Seção exclusiva \"Erro Comum x Como Fazer Certo\" pra você nunca mais voltar de graça pra arrumar goteira."],
                ].map(([t, d], i) => (
                  <li key={t}>
                    <details className="group rounded-2xl bg-white border border-[#F1D7B8] border-l-4 border-l-[#E07A1F] shadow-[0_3px_10px_rgba(90,52,22,0.08)] open:shadow-[0_6px_16px_rgba(224,122,31,0.18)] transition-shadow">
                      <summary className="flex items-center gap-3 p-3 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
                        <span className="flex-none w-8 h-8 rounded-full bg-gradient-to-br from-[#F7A21B] to-[#E0570F] text-white font-extrabold font-poppins flex items-center justify-center shadow-[0_2px_6px_rgba(224,87,15,0.35)]">{i + 1}</span>
                        <span className="flex-1 text-left font-extrabold text-[14px] md:text-base text-[#5A3416] leading-snug">{t.replace(/:$/, "")}</span>
                        <span className="flex-none w-7 h-7 rounded-full bg-[#FFF1E0] border border-[#F3B670] flex items-center justify-center text-[#E07A1F] transition-transform duration-300 group-open:rotate-180" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                        </span>
                      </summary>
                      <p className="px-3.5 pb-3.5 pl-[3.6rem] -mt-1 text-[13.5px] md:text-[15px] text-[#6b4a2b] leading-snug">{d.trim()}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Imagem de exemplos de projetos - full width */}
      <div className="mt-8 relative" style={{ aspectRatio: `${PROJETOS_IMAGE_WIDTH}/${PROJETOS_IMAGE_HEIGHT}` }}>
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 pointer-events-none z-10">
          {AMBIENTES.map((a) => (
            <div key={a} className="flex items-end justify-start p-2 md:p-4">
              <span className="bg-[#5A3416]/90 text-white text-[11px] md:text-sm font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-md shadow">{a}</span>
            </div>
          ))}
        </div>
        <img
          src={projetosGrid}
          srcSet={`${projetosGridSm} 800w, ${projetosGrid} 1080w`}
          sizes="100vw"
          alt="Pergolados de madeira prontos: varanda, área gourmet, deck, rústico, cobertura e garagem"
          width={PROJETOS_IMAGE_WIDTH}
          height={PROJETOS_IMAGE_HEIGHT}
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async" />
      </div>

      <div className="container mx-auto px-4 mt-10">
        <div className="max-w-xl mx-auto">
          <BonusExplicados />
        </div>
      </div>

    </section>);
});

ContentSection.displayName = "ContentSection";

export default ContentSection;
