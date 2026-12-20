import { useEffect } from "preact/hooks";

// Um único listener de rolagem, limitado por requestAnimationFrame (AGENTS.md):
// - [data-v]: --v vai de 0 (entrando por baixo) a 1 (saindo por cima)
// - [data-timeline]: --f é quanto da linha do processo já foi pintado; [data-node] acende ao passar do meio da tela
export function useScrollProgress() {
  useEffect(() => {
    const views = Array.from(document.querySelectorAll<HTMLElement>("main [data-v]"));
    const timelines = Array.from(document.querySelectorAll<HTMLElement>("main [data-timeline]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of views) {
        const b = el.getBoundingClientRect();
        const v = Math.max(0, Math.min(1, (vh - b.top) / (vh + b.height)));
        el.style.setProperty("--v", v.toFixed(4));
      }
      const mark = vh * 0.6;
      for (const t of timelines) {
        const b = t.getBoundingClientRect();
        t.style.setProperty("--f", Math.max(0, Math.min(1, (mark - b.top) / (b.height + 90))).toFixed(4));
        t.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => {
          const r = n.getBoundingClientRect();
          n.classList.toggle("is-on", r.top + r.height / 2 < mark);
        });
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.documentElement.classList.add("mz-js");
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}
