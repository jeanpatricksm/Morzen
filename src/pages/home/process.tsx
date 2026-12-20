import { ChevronDown, ChevronRight } from "lucide-preact";
import { socialProfiles } from "@/lib/seo";

// "Não escondemos o processo": três passos alternando de lado, ligados por uma linha
// que se pinta conforme a rolagem (variáveis CSS atualizadas por useScrollProgress).
const OPTIONS = ["Uma presença digital", "Uma visão do negócio", "Algo próprio", "Ainda não sei"];

const STAGES: [string, string][] = [
  ["Entendimento", "ok"],
  ["Rascunho", "ok"],
  ["Construção", "now"],
  ["Ajustes", ""],
  ["No ar", ""],
];

function FormMock() {
  return (
    <div className="mz-mock" aria-hidden="true">
      <p className="mz-mock-kicker">Etapa 01</p>
      <p className="mz-mock-title">O que você quer construir?</p>
      <div className="mz-mock-opts">
        {OPTIONS.map((o, i) => (
          <span key={o} style={{ "--i": String(i) }}>
            <i />
            {o}
          </span>
        ))}
      </div>
    </div>
  );
}

function BlueprintMock() {
  return (
    <div className="mz-mock is-blueprint" aria-hidden="true">
      <svg viewBox="0 0 420 250">
        <g stroke="#e6e1f6">
          {Array.from({ length: 21 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 21} 0V250`} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 25}H420`} />
          ))}
        </g>
        <g fill="none" stroke="#6445d8" stroke-width="2">
          <rect x="40" y="70" width="340" height="56" />
          <rect x="105" y="142" width="210" height="14" />
          <rect x="150" y="174" width="120" height="30" rx="15" />
          <path d="M40 54h340M40 48v12M380 48v12M136 174v30M130 174h12M130 204h12" />
        </g>
        <g fill="#6445d8" font-family="Archivo, sans-serif" font-weight="600" font-size="13">
          <text x="210" y="42" text-anchor="middle">
            924 px
          </text>
          <text x="126" y="194" text-anchor="end">
            44 px
          </text>
        </g>
        <g fill="#17151b" font-family="Archivo, sans-serif" font-weight="500" font-size="13">
          <text x="282" y="186">
            Um botão,
          </text>
          <text x="282" y="202">
            um próximo passo
          </text>
          <text x="40" y="236">
            Chevron sempre, seta nunca
          </text>
        </g>
      </svg>
    </div>
  );
}

function TimelineMock() {
  return (
    <div className="mz-mock" aria-hidden="true">
      <p className="mz-mock-kicker">Acompanhe</p>
      <ol className="mz-mock-stages">
        {STAGES.map(([t, c]) => (
          <li key={t} className={c}>
            <i />
            {t}
          </li>
        ))}
      </ol>
      <span className="mz-mock-live">
        <i />
        Construindo ao vivo
      </span>
    </div>
  );
}

const STEPS = [
  {
    title: "Entendemos o problema",
    text: "Cada projeto parte da dor, da rotina e das particularidades de quem precisa da solução.",
    mock: <FormMock />,
  },
  {
    title: "Construímos junto",
    text: "Clientes e pessoas que acompanham a Morzen fazem parte da conversa, não apenas do resultado.",
    mock: <BlueprintMock />,
  },
  {
    title: "Mostramos cada etapa",
    text: "Você entende o que está sendo decidido, testado e ajustado em cada etapa.",
    mock: <TimelineMock />,
  },
];

export function Process() {
  return (
    <section className="mz-pr" id="processo" aria-labelledby="process-title">
      <div className="mz-wrap">
        <div className="mz-pr-head">
          <p className="mz-eyebrow">Bastidores</p>
          <h2 id="process-title" className="mz-serif">
            Não escondemos o processo
          </h2>
          <p className="mz-lead">
            Mostramos as decisões, as dúvidas e o trabalho que existe entre uma necessidade e uma solução que realmente
            funciona.
          </p>
        </div>

        <ol className="mz-steps" data-timeline>
          <span className="mz-steps-track" aria-hidden="true">
            <i />
          </span>
          {STEPS.map((s, i) => (
            <li key={s.title} className={`mz-step-row${i % 2 ? " is-rev" : ""}`} data-v>
              <div className="mz-step-copy">
                <p className="mz-step-kicker">Passo {String(i + 1).padStart(2, "0")}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <span className="mz-step-node" aria-hidden="true" data-node>
                {i + 1}
              </span>
              {s.mock}
            </li>
          ))}
        </ol>

        <div className="mz-pr-end">
          <span className="mz-step-node is-end" aria-hidden="true">
            <ChevronDown />
          </span>
          <a className="mz-pill-btn" href={socialProfiles.instagram} target="_blank" rel="noopener noreferrer">
            Acompanhe nossa construção <ChevronRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
