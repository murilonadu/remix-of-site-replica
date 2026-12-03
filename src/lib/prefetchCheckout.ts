/**
 * Deixa a conexão com o checkout da GG aberta quando o visitante chega perto dos
 * planos (#ofertas) e quando o pop-up abre. Assim, no clique, o checkout começa a
 * carregar sem esperar DNS/conexão. Leve: não baixa a página do checkout nem
 * dispara nenhum evento de pixel. Não muda nada no visual.
 */
const GG = "https://ggcheckout.app";

function warmConnection() {
  if (typeof document === "undefined") return;
  // Adiciona de novo a cada chamada: o navegador fecha conexões paradas depois de alguns segundos
  [false, true].forEach((cors) => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = GG;
    if (cors) link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  });
}

/** Chamado quando o pop-up abre (o clique pro checkout está a 1 toque). */
export function prefetchCheckout(_href?: string) {
  warmConnection();
}

export function installCheckoutPrefetch() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  const start = () => {
    const target = document.getElementById("ofertas");
    if (!target) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) warmConnection();
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(target);
  };
  if (document.readyState === "complete") setTimeout(start, 1000);
  else window.addEventListener("load", () => setTimeout(start, 1000), { once: true });
}
