export interface Project {
  id: string;
  title: string;
  /** Linha que explica o que a imagem é (ver AGENTS.md, ressalva 9; o visual fica em form-project-step.tsx). */
  kind: string;
  description: string[];
}

export const projects: Project[] = [
  {
    id: "0",
    title: "Uma presença digital",
    kind: "Site / landing page · ex.: Ana Júlia Advogada",
    description: ["Primeira impressão com personalidade", "Clareza em qualquer tela"],
  },
  {
    id: "1",
    title: "Uma visão do negócio",
    kind: "Dashboard / painel de indicadores",
    description: ["Leitura rápida do que importa", "Decisões com menos ruído"],
  },
  {
    id: "2",
    title: "Algo próprio",
    kind: "Sistema, app iOS ou MVP · ex.: EOS Fit",
    description: ["Uma ideia desenhada ao seu redor", "Tecnologia que acompanha o momento"],
  },
];

export const unknownProject: Project = {
  id: "unknown",
  title: "Ainda não sei",
  kind: "Sem problema",
  description: ["A gente descobre junto qual o melhor caminho"],
};
