import { useEffect, memo } from "react";

/**
 * Player padrão da Wistia (mesmo código de incorporação, com a configuração feita na Wistia, ex.: autoplay).
 * O espaço do vídeo é reservado desde o início (sem a página "pular"), e os scripts da Wistia
 * só são carregados quando a pessoa começa a usar a página (ou após 8 s), para não atrasar a primeira tela.
 */
const WistiaEmbed = memo(({ mediaId, aspect = "0.5625" }: { mediaId: string; aspect?: string }) => {
  useEffect(() => {
    const add = (src: string, module = false) => {
      if (document.querySelector(`script[src="${src}"]`)) return;
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      if (module) s.type = "module";
      document.head.appendChild(s);
    };
    const load = () => {
      add("https://fast.wistia.com/player.js");
      add(`https://fast.wistia.com/embed/${mediaId}.js`, true);
    };
    // Carrega o player no primeiro sinal de que a pessoa está usando a página
    // (rolar, tocar, mexer o mouse ou teclar) ou, no máximo, 8 s depois de abrir.
    // Assim o player (≈1 MB de script) não trava o celular enquanto a primeira tela aparece.
    const eventos = ["scroll", "touchstart", "pointerdown", "mousemove", "keydown"];
    let feito = false;
    const go = () => {
      if (feito) return;
      feito = true;
      eventos.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      load();
    };
    eventos.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    const timer = window.setTimeout(go, 8000);
    return () => {
      eventos.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
    };
  }, [mediaId]);

  const a = parseFloat(aspect);
  const html =
    `<style>wistia-player[media-id='${mediaId}']:not(:defined) { background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/${mediaId}/swatch'); display: block; filter: blur(5px); padding-top:${(100 / a).toFixed(2)}%; }</style>` +
    `<wistia-player media-id="${mediaId}" aspect="${aspect}" style="position:absolute;inset:0;width:100%;height:100%"></wistia-player>`;
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: `${a}` }}>
      <div style={{ position: "absolute", inset: 0 }} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
});

WistiaEmbed.displayName = "WistiaEmbed";
export default WistiaEmbed;
