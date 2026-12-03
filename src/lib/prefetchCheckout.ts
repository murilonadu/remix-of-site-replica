/**
 * Pré-carrega os checkouts da GG em segundo plano quando o visitante chega perto
 * da seção de planos (#ofertas). Assim, no clique, o checkout abre mais rápido.
 * Não muda nada no visual e não dispara nenhum evento de pixel (só baixa o HTML).
 */
const CHECKOUTS = [
  "https://ggcheckout.app/checkout/v5/1TMlLGIlBL86oXifTspo", // Premium R$ 29,90
  "https://ggcheckout.app/checkout/v5/tKt9vSrCBlVBoTUOW44e", // Básico R$ 10
];

const prefetched = new Set<string>();

/** Pré-carrega um checkout específico (ex.: o de R$ 17 quando o pop-up abre). */
export function prefetchCheckout(href: string) {
  if (typeof document === "undefined") return;
  // Mesmo endereço que o botão vai abrir (com as UTMs), senão o navegador não reaproveita
  const qs = window.location.search;
  href = qs ? `${href}${href.includes("?") ? "&" : "?"}${qs.substring(1)}` : href;
  if (prefetched.has(href)) return;
  prefetched.add(href);
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = href;
  link.as = "document";
  document.head.appendChild(link);
}

let done = false;

function prefetchAll() {
  if (done) return;
  done = true;
  CHECKOUTS.forEach(prefetchCheckout);
}

export function installCheckoutPrefetch() {
  if (typeof window === "undefined") return;
  // Respeita quem está economizando dados
  const conn = (navigator as any).connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;

  const start = () => {
    const target = document.getElementById("ofertas");
    if (!target || !("IntersectionObserver" in window)) {
      setTimeout(prefetchAll, 15000);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          prefetchAll();
        }
      },
      { rootMargin: "1200px 0px" }
    );
    io.observe(target);
  };

  if (document.readyState === "complete") setTimeout(start, 1500);
  else window.addEventListener("load", () => setTimeout(start, 1500), { once: true });
}
