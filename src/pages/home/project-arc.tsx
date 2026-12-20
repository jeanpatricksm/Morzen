import { ChevronLeft, ChevronRight } from "lucide-preact";
import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";
import { DashboardIllustration } from "./dashboard-illustration";

// Projetos em arco de cartazes: arrasta, gira sozinho e o nome do projeto aparece embaixo.
// Foco na capacidade; o projeto real aparece como "Exemplo" (AGENTS.md, regra 7).
// Animação toda por estilo direto dentro de requestAnimationFrame, sem setState por quadro.

interface Poster {
  name: string;
  tag: string;
  title: string;
  phrase: string;
  cta: string;
  href: string;
  bg: string;
  ink: string;
  shot?: { src: string; width: number; height: number; pos: string; h?: number };
  extra?: ComponentChildren;
}

const POSTERS: Poster[] = [
  {
    name: "EOS Fit",
    tag: "App iOS · Exemplo",
    title: "Every day, forward.",
    phrase: "Treino e nutrição no mesmo app: ficha, séries, plano alimentar e evolução num lugar só.",
    cta: "Conhecer o EOS Fit",
    href: "https://eosfit.com.br/",
    bg: "radial-gradient(120% 80% at 50% 30%, #9d82ff, #6445d8 45%, #33246b 85%)",
    ink: "#f7f7f4",
    shot: { src: "/projects/landing-eos-fit.webp", width: 1000, height: 625, pos: "60% 10%" },
    extra: (
      <div className="mz-arc-phone">
        <img src="/projects/app-eos-fit.webp" alt="" width={780} height={1688} loading="lazy" decoding="async" />
      </div>
    ),
  },
  {
    name: "Grimo",
    tag: "Rede social · Exemplo",
    title: "Uma rede social pra quem lê.",
    phrase: "Uma rede social pequena e bonita para quem lê, com estantes, metas e o resumo do mês.",
    cta: "Conhecer o Grimo",
    href: "/servicos/aplicativos-e-produtos-digitais",
    bg: "linear-gradient(170deg, #c8b9ff, #b9a8ff)",
    ink: "#201835",
    shot: { src: "/projects/landing-grimo.webp", width: 1000, height: 490, pos: "20% 50%" },
  },
  {
    name: "Ana Júlia",
    tag: "Landing page · Exemplo",
    title: "Ana Júlia Advogada",
    phrase: "Uma landing com clareza e personalidade, que representa o escritório e leva direto ao contato.",
    cta: "Ver a landing page",
    href: "https://anajuliavilelaadvogada.com/",
    bg: "linear-gradient(170deg, #33246b, #201835 60%)",
    ink: "#f7f7f4",
    shot: { src: "/projects/landing-ana-julia.webp", width: 1440, height: 900, pos: "50% 0%" },
  },
  {
    name: "Bélier",
    tag: "Landing page · Exemplo",
    title: "Você escolhe a casa.",
    phrase: "Landing de um correspondente CAIXA: conversa, papelada, análise e conquista, explicadas antes do primeiro contato.",
    cta: "Ver a landing page",
    href: "https://jeanpatricksm.github.io/CREDSAN/",
    bg: "#f7f7f4",
    ink: "#17151b",
    shot: { src: "/projects/landing-belier.webp", width: 1000, height: 625, pos: "20% 0%" },
  },
  {
    name: "Ritma",
    tag: "Sistema · Produto Morzen",
    title: "A agenda da clínica num lugar só.",
    phrase: "Nosso sistema para clínicas: agenda geral, pacientes, equipe e profissionais num só lugar.",
    cta: "Quero conhecer o Ritma",
    href: "/new_project",
    bg: "#6445d8",
    ink: "#f7f7f4",
    shot: { src: "/projects/sistema-ritma.webp", width: 900, height: 573, pos: "0% 0%", h: 236 },
  },
  {
    name: "Sistemas",
    tag: "Sistema sob medida",
    title: "Cada peça no seu lugar.",
    phrase: "Sistemas internos que reduzem o improviso e tornam tarefas importantes mais simples.",
    cta: "Conhecer este serviço",
    href: "/servicos/sistemas-internos",
    bg: "#17151b",
    ink: "#f7f7f4",
    extra: (
      <div className="mz-arc-db">
        <DashboardIllustration decorative />
      </div>
    ),
  },
];

const P = POSTERS.length;
const CARDS = [...POSTERS, ...POSTERS]; // duas voltas para o arco nunca ficar vazio
const N = CARDS.length;
const R = 1650;
const A = 402 / R;

function PosterCard({ p }: { p: Poster }) {
  return (
    <div className="mz-arc-face" style={{ background: p.bg, color: p.ink }}>
      <span className="mz-arc-tag">{p.tag}</span>
      {p.shot && (
        <div className="mz-arc-shot">
          <img
            src={p.shot.src}
            alt=""
            width={p.shot.width}
            height={p.shot.height}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: p.shot.pos, height: `${p.shot.h ?? 200}px` }}
          />
        </div>
      )}
      {p.extra}
      <p className="mz-arc-title" style={p.extra && p.shot ? { right: "136px" } : undefined}>
        {p.title}
      </p>
    </div>
  );
}

export function ProjectArc() {
  const secRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const phraseRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctl = useRef({ step: (_n: number) => {} });

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const st = { pos: 0, target: 0, vel: 0, hold: 0, over: false, k: 1, visible: false, key: "" };
    let drag: { x: number; p: number; lx: number; lt: number; v: number; live?: boolean } | null = null;
    let raf = 0;
    let last = 0;
    let act = -1;

    const step = (n: number) => {
      st.target = Math.round(st.target) + n;
      st.hold = 0;
      kick();
    };
    ctl.current.step = step;

    const render = () => {
      const W = sec.offsetWidth;
      st.k = W > 860 ? 1 : 0.74;
      const key = `${st.pos.toFixed(4)}|${W}`;
      if (key === st.key) return;
      st.key = key;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        let d = (((i - st.pos) % N) + N) % N;
        if (d > N / 2) d -= N;
        const near = Math.max(0, 1 - Math.abs(d));
        const e = near * near * (3 - 2 * near);
        const r = d * A;
        el.style.zIndex = String(Math.round(100 - Math.abs(d) * 10));
        el.style.visibility = Math.abs(d) > 3.2 ? "hidden" : "visible";
        el.style.transform = `translate3d(${(R * Math.sin(r) * st.k).toFixed(2)}px,${((R * (1 - Math.cos(r)) + (1 - e) * 30) * st.k).toFixed(2)}px,0) rotate(${(r * 57.3 + Math.max(-8, Math.min(8, st.vel * 1.6))).toFixed(2)}deg) scale(${((0.88 + e * 0.12) * st.k).toFixed(4)})`;
        el.style.setProperty("--e", e.toFixed(3));
      });
      nameRefs.current.forEach((el, i) => {
        if (!el) return;
        let d = (((i - st.pos) % P) + P) % P;
        if (d > P / 2) d -= P;
        el.style.visibility = Math.abs(d) < 1 ? "visible" : "hidden";
        el.style.transform = `translateY(${(d * 106).toFixed(1)}%) rotate(${(d * 5).toFixed(2)}deg)`;
      });
      const a = (((Math.round(st.pos) % P) + P) % P);
      if (a !== act) {
        act = a;
        phraseRefs.current.forEach((el, i) => {
          if (!el) return;
          el.classList.toggle("is-on", i === a);
          if (i === a) el.removeAttribute("inert");
          else el.setAttribute("inert", "");
        });
      }
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const live = !reduced.matches;
      if (!drag || !drag.live) {
        if (!live) {
          st.pos = st.target;
          st.vel = 0;
        } else
          for (let i = 0; i < 4; i++) {
            const h = dt / 4;
            st.vel += ((st.target - st.pos) * 42 - st.vel * 10.5) * h;
            st.pos += st.vel * h;
          }
      }
      if (live && st.visible && !st.over && !drag) {
        st.hold += dt;
        if (st.hold > 4.2) step(1);
      }
      render();
      const moving = Math.abs(st.target - st.pos) > 0.0005 || Math.abs(st.vel) > 0.0005 || !!drag;
      if (st.visible && (moving || (live && !st.over))) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    function kick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(([e]) => {
      st.visible = e.isIntersecting;
      if (st.visible) kick();
    });
    io.observe(sec);

    const down = (e: PointerEvent) => {
      if (e.button || (e.target as HTMLElement).closest("button,a")) return;
      drag = { x: e.clientX, p: st.pos, lx: e.clientX, lt: e.timeStamp, v: 0 };
      kick();
    };
    const move = (e: PointerEvent) => {
      const d = drag;
      if (!d) return;
      const k = 1 / 402 / st.k;
      const dx = (e.clientX - d.x) * k;
      if (!d.live && Math.abs(dx) < 0.02) return;
      d.live = true;
      sec.style.cursor = "grabbing";
      d.v = d.v * 0.6 - (((e.clientX - d.lx) * k) / Math.max(1, e.timeStamp - d.lt)) * 400;
      d.lx = e.clientX;
      d.lt = e.timeStamp;
      st.pos = st.target = d.p - dx;
      st.vel = 0;
      kick();
    };
    const up = () => {
      const d = drag;
      drag = null;
      if (!d || !d.live) return;
      sec.style.cursor = "";
      st.vel = d.v;
      const c = Math.round(st.pos);
      st.target = Math.max(c - 1, Math.min(c + 1, Math.round(st.pos + d.v * 0.3)));
      st.hold = 0;
      kick();
    };
    const enter = () => {
      st.over = true;
    };
    const leave = () => {
      st.over = false;
      kick();
    };
    const noDrag = (e: Event) => e.preventDefault();
    const resize = () => kick();

    sec.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    sec.addEventListener("dragstart", noDrag);
    sec.addEventListener("pointerenter", enter);
    sec.addEventListener("pointerleave", leave);
    sec.addEventListener("focusin", enter);
    sec.addEventListener("focusout", leave);
    window.addEventListener("resize", resize);
    render();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      sec.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      sec.removeEventListener("dragstart", noDrag);
      sec.removeEventListener("pointerenter", enter);
      sec.removeEventListener("pointerleave", leave);
      sec.removeEventListener("focusin", enter);
      sec.removeEventListener("focusout", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      ref={secRef}
      className="mz-arc"
      id="projetos"
      aria-roledescription="carrossel"
      aria-labelledby="work-title"
    >
      <div className="mz-arc-ring" aria-hidden="true" />
      <div className="mz-arc-head">
        <p className="mz-eyebrow">Projetos</p>
        <h2 id="work-title">Software que respeita o problema antes de escolher a tecnologia.</h2>
      </div>

      {CARDS.map((p, i) => (
        <div
          key={i}
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          className="mz-arc-card"
          style={{ visibility: i === 0 ? "visible" : "hidden" }}
          aria-hidden={i >= P ? "true" : undefined}
          role={i < P ? "group" : undefined}
          aria-label={i < P ? `${p.name}: ${p.tag}` : undefined}
        >
          <PosterCard p={p} />
        </div>
      ))}

      <div className="mz-arc-names" aria-hidden="true">
        {POSTERS.map((p, i) => (
          <p
            key={p.name}
            ref={(el) => {
              nameRefs.current[i] = el;
            }}
          >
            {p.name}
          </p>
        ))}
      </div>

      <div className="mz-arc-phrases" aria-live="polite">
        {POSTERS.map((p, i) => {
          const external = p.href.startsWith("http");
          return (
            <div
              key={p.name}
              ref={(el) => {
                phraseRefs.current[i] = el;
              }}
              className={i === 0 ? "is-on" : ""}
              inert={i !== 0}
            >
              <p>{p.phrase}</p>
              <a
                className="mz-pill-btn"
                href={p.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {p.cta} <ChevronRight aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>

      <button type="button" className="mz-arc-btn is-prev" aria-label="Projeto anterior" onClick={() => ctl.current.step(-1)}>
        <ChevronLeft aria-hidden="true" />
      </button>
      <button type="button" className="mz-arc-btn is-next" aria-label="Próximo projeto" onClick={() => ctl.current.step(1)}>
        <ChevronRight aria-hidden="true" />
      </button>
    </section>
  );
}
