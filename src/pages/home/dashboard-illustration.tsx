import { ChevronDown } from "lucide-preact";

// Painel ilustrativo (números de exemplo, não são de cliente). Desenhado em HTML/SVG, sem imagem.
const W = 336;
const H = 176;
const MAX = 70;
const VALUES = [22, 25, 24, 28, 27, 31, 30, 29, 33, 35, 32, 36, 38, 37, 41, 40, 43, 42, 46, 44, 48, 47, 51, 50, 49, 53, 55, 54, 57, 58];
const POINTS = VALUES.map((v, i) => [(i * W) / (VALUES.length - 1), H - (v / MAX) * H] as const);
const LINE = POINTS.reduce((d, [x, y], i) => {
  if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
  const [x0, y0] = POINTS[i - 1];
  const mx = ((x0 + x) / 2).toFixed(1);
  return `${d}C${mx} ${y0.toFixed(1)} ${mx} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
}, "");
const AREA = `${LINE}L${W} ${H}L0 ${H}Z`;
const [LX, LY] = POINTS[POINTS.length - 1];
const TICKS = [0, 20, 40, 60];
const DAYS: [number, "start" | "middle" | "end"][] = [
  [1, "start"],
  [8, "middle"],
  [15, "middle"],
  [22, "middle"],
  [30, "end"],
];

const KPIS = [
  ["Pedidos", "1.284", "+12%"],
  ["Ticket médio", "R$ 186", "+4%"],
  ["Tempo de resposta", "2h10", "−18%"],
];
const CHANNELS: [string, number][] = [
  ["WhatsApp", 46],
  ["Site", 31],
  ["Indicação", 23],
];
const STAGES: [string, number][] = [
  ["Novo", 18],
  ["Em andamento", 32],
  ["Concluído", 74],
];

export function DashboardIllustration({ decorative = false }: { decorative?: boolean }) {
  return (
    <div
      className="mz-db"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Painel ilustrativo com pedidos do mês, origem dos pedidos e etapas"}
      aria-hidden={decorative ? "true" : undefined}
    >
      <div className="mz-db-head" aria-hidden="true">
        <div>
          <p className="mz-db-title">Visão geral</p>
          <p className="mz-db-sub">Dezembro 2026 · painel ilustrativo</p>
        </div>
        <div className="mz-db-seg">
          <span>Semana</span>
          <span className="is-on">Mês</span>
        </div>
        <span className="mz-db-filter">
          Todas as lojas <ChevronDown />
        </span>
      </div>

      <div className="mz-db-kpis" aria-hidden="true">
        {KPIS.map(([label, value, delta], i) => (
          <div key={label} className="mz-db-kpi" style={{ "--i": String(i) }}>
            <p>{label}</p>
            <b>{value}</b>
            <span>{delta}</span>
          </div>
        ))}
      </div>

      <div className="mz-db-grid" aria-hidden="true">
        <div className="mz-db-box">
          <p className="mz-db-box-title">Pedidos por dia</p>
          <div className="mz-db-tip">
            <b>58 pedidos</b>
            <span>30 dez</span>
          </div>
          <svg className="mz-db-chart" viewBox={`-30 -8 ${W + 40} ${H + 28}`}>
            <defs>
              <linearGradient id="mz-db-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#6445d8" stop-opacity=".22" />
                <stop offset="1" stop-color="#6445d8" stop-opacity="0" />
              </linearGradient>
            </defs>
            <g stroke="#ebe9f4" stroke-width="1">
              {TICKS.map((v) => (
                <path key={v} d={`M0 ${(H - (v / MAX) * H).toFixed(1)}H${W}`} />
              ))}
            </g>
            <g className="mz-db-axis">
              {TICKS.map((v) => (
                <text key={v} x="-8" y={(H - (v / MAX) * H + 3.5).toFixed(1)} text-anchor="end">
                  {v}
                </text>
              ))}
              {DAYS.map(([d, anchor]) => (
                <text key={d} x={(((d - 1) * W) / 29).toFixed(1)} y={H + 16} text-anchor={anchor}>
                  {d} dez
                </text>
              ))}
            </g>
            <path className="mz-db-area" d={AREA} fill="url(#mz-db-fill)" />
            <path
              className="mz-db-line"
              d={LINE}
              pathLength={1}
              fill="none"
              stroke="#6445d8"
              stroke-width="2"
              stroke-linecap="round"
            />
            <path d={`M${LX.toFixed(1)} ${LY.toFixed(1)}V${H}`} stroke="#17151b" stroke-opacity=".25" stroke-dasharray="3 3" />
            <circle className="mz-db-dot" cx={LX.toFixed(1)} cy={LY.toFixed(1)} r="5" fill="#6445d8" stroke="#fff" stroke-width="2" />
          </svg>
        </div>

        <div className="mz-db-box">
          <p className="mz-db-box-title">Origem dos pedidos</p>
          {CHANNELS.map(([name, pct], i) => (
            <div key={name} className="mz-db-bar" style={{ "--w": (pct / 46).toFixed(3), "--i": String(i) }}>
              <p>
                <span>{name}</span>
                <b>{pct}%</b>
              </p>
              <i>
                <em />
              </i>
            </div>
          ))}
          <div className="mz-db-stages">
            {STAGES.map(([name, n]) => (
              <div key={name}>
                <span>{name}</span>
                <b>{n}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
