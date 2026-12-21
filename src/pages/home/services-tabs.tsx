import { Check, ChevronRight } from "lucide-preact";
import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { services } from "@/lib/services";
import { DashboardIllustration } from "./dashboard-illustration";

// Abas de serviços: cada aba mostra um exemplo real (ou um painel ilustrativo) e o que entregamos.
// Elas trocam sozinhas até a pessoa escolher uma; com movimento reduzido ficam paradas.
const TABS = [
  { slug: "sites-e-landing-pages", kicker: "Web · Presença digital" },
  { slug: "dashboards-e-interfaces", kicker: "Painel sob medida · Visão operacional" },
  { slug: "sistemas-internos", kicker: "Operação · Gestão sob medida" },
  { slug: "aplicativos-e-produtos-digitais", kicker: "Mobile · Produtos digitais" },
];

const LANDINGS = [
  { name: "Ana Júlia Advogada", src: "/projects/landing-ana-julia.webp", width: 1440, height: 900, pos: "50% 0%" },
  { name: "Bélier", src: "/projects/landing-belier.webp", width: 1000, height: 625, pos: "0% 0%" },
  { name: "EOS Fit", src: "/projects/landing-eos-fit.webp", width: 1000, height: 625, pos: "0% 0%" },
  { name: "Grimo", src: "/projects/landing-grimo.webp", width: 1000, height: 490, pos: "12% 0%" },
];

const DECK_MS = 3400;
const TAB_MS = 6000;

function LandingDeck({ active, onUserPick }: { active: boolean; onUserPick: () => void }) {
  const [front, setFront] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const n = LANDINGS.length;

  const goTo = (f: number) => {
    if (f === front) return;
    if ((front + 1) % n === f) {
      setLeaving(front);
      window.setTimeout(() => setLeaving(null), 450);
    }
    setFront(f);
  };

  // a landing da frente desce e vai para o fundo da pilha a cada poucos segundos
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => goTo((front + 1) % n), DECK_MS);
    return () => window.clearTimeout(t);
  }, [active, front]);

  return (
    <div className="mz-vis mz-deck" style={{ background: "#ebe9f4" }}>
      {LANDINGS.map((l, i) => (
        <div key={l.name} className={`mz-shot mz-deck-card${leaving === i ? " is-out" : ""}`} data-p={(i - front + n) % n}>
          <img
            src={l.src}
            alt={`Landing page ${l.name}`}
            width={l.width}
            height={l.height}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: l.pos }}
          />
        </div>
      ))}
      <div className="mz-deck-foot">
        <p className="mz-vis-cap" aria-live="polite">
          Exemplo · <b>{LANDINGS[front].name}</b>
        </p>
        <div className="mz-deck-dots">
          {LANDINGS.map((l, i) => (
            <button
              key={l.name}
              type="button"
              className={i === front ? "is-on" : ""}
              aria-label={`Ver landing page ${l.name}`}
              aria-pressed={i === front}
              onClick={() => {
                onUserPick();
                goTo(i);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface VisualProps {
  slug: string;
  active: boolean;
  onUserPick?: () => void;
}

/** Exemplo visual de cada serviço (abas da home e páginas /servicos/:slug). */
export function ServiceVisual({ slug, active, onUserPick = () => {} }: VisualProps) {
  if (slug === "sites-e-landing-pages") return <LandingDeck active={active} onUserPick={onUserPick} />;
  if (slug === "dashboards-e-interfaces")
    return (
      <div className="mz-vis mz-vis-db" style={{ background: "#c8b9ff" }}>
        <DashboardIllustration />
        <p className="mz-vis-cap">Painel ilustrativo · visão operacional</p>
      </div>
    );
  if (slug === "sistemas-internos")
    return (
      <div className="mz-vis" style={{ background: "#201835", color: "#f7f7f4" }}>
        <div className="mz-shot">
          <img
            src="/projects/sistema-ritma.webp"
            alt="Agenda geral do Ritma, sistema da Morzen para clínicas"
            width={900}
            height={573}
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="mz-vis-cap">Exemplo · Ritma, nosso sistema para clínicas</p>
      </div>
    );
  return (
    <div className="mz-vis" style={{ background: "#6445d8", color: "#f7f7f4" }}>
      <div className="mz-vis-phone">
        <img
          src="/projects/app-eos-fit.webp"
          alt="Tela inicial do app EOS Fit"
          width={780}
          height={1688}
          loading="lazy"
          decoding="async"
        />
      </div>
      <p className="mz-vis-cap">Exemplo · EOS Fit, app iOS</p>
    </div>
  );
}

export function ServicesTabs() {
  const [tab, setTab] = useState(0);
  const [user, setUser] = useState(false);
  const indRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const secRef = useRef<HTMLElement>(null);

  // indicador deslizante sob a aba ativa
  useLayoutEffect(() => {
    const place = () => {
      const b = btnRefs.current[tab];
      const ind = indRef.current;
      if (!b || !ind) return;
      ind.style.width = `${b.offsetWidth}px`;
      ind.style.transform = `translateX(${b.offsetLeft - 6}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);

  // troca automática com barrinha de progresso (variável CSS, sem setState por quadro)
  useEffect(() => {
    if (user || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dur = tab === 0 ? DECK_MS * LANDINGS.length : TAB_MS;
    const btn = btnRefs.current[tab];
    let raf = 0;
    let elapsed = 0;
    let last = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    if (secRef.current) io.observe(secRef.current);
    const loop = (now: number) => {
      const dt = last ? now - last : 0;
      last = now;
      if (visible) elapsed += dt;
      btn?.style.setProperty("--tp", Math.min(1, elapsed / dur).toFixed(3));
      if (elapsed >= dur) {
        setTab((t) => (t + 1) % TABS.length);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      btn?.style.setProperty("--tp", "0");
    };
  }, [tab, user]);

  const choose = (i: number) => {
    setUser(true);
    setTab(i);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (tab + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
    choose(next);
    btnRefs.current[next]?.focus();
  };

  return (
    <section ref={secRef} className="mz-sv" id="servicos" aria-labelledby="services-title">
      <div className="mz-wrap">
        <div className="mz-sv-head">
          <div>
            <p className="mz-eyebrow">Serviços</p>
            <h2 id="services-title" className="mz-serif">
              Caminhos que construímos com você
            </h2>
          </div>
          <p className="mz-lead">
            Quatro frentes sob medida: cada página explica o que buscamos melhorar, como trabalhamos e as dúvidas mais
            comuns antes de começar.
          </p>
        </div>

        <div className="mz-tabs" role="tablist" aria-label="Serviços" onKeyDown={onKey}>
          <span ref={indRef} className="mz-tabs-ind" aria-hidden="true" />
          {TABS.map((t, i) => (
            <button
              key={t.slug}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.slug}`}
              aria-controls={`panel-${t.slug}`}
              aria-selected={i === tab}
              tabIndex={i === tab ? 0 : -1}
              className={`mz-tab${i === tab ? " is-on" : ""}`}
              onClick={() => choose(i)}
            >
              {services.find((s) => s.slug === t.slug)!.label}
              <b aria-hidden="true">
                <i />
              </b>
            </button>
          ))}
        </div>

        <div className="mz-pans">
          {TABS.map((t, i) => {
            const s = services.find((x) => x.slug === t.slug)!;
            return (
              <div
                key={t.slug}
                id={`panel-${t.slug}`}
                role="tabpanel"
                aria-labelledby={`tab-${t.slug}`}
                aria-hidden={i !== tab}
                inert={i !== tab}
                className={`mz-pan${i === tab ? " is-on" : ""}`}
              >
                <ServiceVisual slug={t.slug} active={i === tab} onUserPick={() => setUser(true)} />
                <div className="mz-pan-copy">
                  <p className="mz-eyebrow">{t.kicker}</p>
                  <h3>{s.title}</h3>
                  <p className="mz-pan-desc">{s.description}</p>
                  <ul>
                    {s.outcomes.map((o) => (
                      <li key={o}>
                        <Check aria-hidden="true" />
                        {o}
                      </li>
                    ))}
                  </ul>
                  <a className="mz-pill-btn" href={`/servicos/${s.slug}`}>
                    Conhecer este serviço <ChevronRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
