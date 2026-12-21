import { ChevronDown, ChevronRight } from "lucide-preact";
import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { areaServed, defaultDescription, siteName, siteUrl, socialProfiles } from "@/lib/seo";
import { services } from "@/lib/services";
import { Hero } from "./hero";
import { Process } from "./process";
import { ProjectArc } from "./project-arc";
import { ServicesTabs } from "./services-tabs";
import { useScrollProgress } from "./use-scroll-progress";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/favicon-192.png`,
  description: defaultDescription,
  email: "contato@morzen.com.br",
  areaServed,
  sameAs: [socialProfiles.instagram, socialProfiles.linkedin, socialProfiles.github],
  founder: [
    {
      "@type": "Person",
      name: "Jean Patrick",
      sameAs: socialProfiles.jeanLinkedin,
    },
    {
      "@type": "Person",
      name: "Diego Rezende",
      sameAs: socialProfiles.diegoLinkedin,
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  inLanguage: "pt-BR",
  publisher: { "@id": `${siteUrl}/#organization` },
};

// dúvidas reais das páginas de serviço (lib/services.ts)
const FAQ = (() => {
  const by = (slug: string) => services.find((x) => x.slug === slug)!.faq;
  const sites = by("sites-e-landing-pages");
  return [sites[0], sites[1], sites[3], by("aplicativos-e-produtos-digitais")[0], by("sistemas-internos")[0]];
})();

const FOUNDERS = [
  {
    name: "Jean Patrick",
    image: "/jean_about_pic",
    width: 1280,
    height: 1292,
    alt: "Foto de Jean Patrick, fundador da Morzen",
    pos: "46% 60%",
    role: "Produto & interface",
    copy: "Produto, interface e detalhe para transformar contexto em uma experiência clara.",
    profile: socialProfiles.jeanLinkedin,
  },
  {
    name: "Diego Rezende",
    image: "/diego_about_pic",
    width: 1280,
    height: 1600,
    alt: "Foto de Diego Rezende, fundador da Morzen",
    pos: "50% 30%",
    role: "Tecnologia & execução",
    copy: "Tecnologia, execução e constância para construir algo que continue fazendo sentido.",
    profile: socialProfiles.diegoLinkedin,
  },
];

export function Home() {
  useScrollProgress();

  return (
    <>
      <main id="conteudo" className="mz-home">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema]).replace(/</g, "\\u003c"),
          }}
        />

        <Hero />
        <ServicesTabs />
        <ProjectArc />
        <Process />

        {/* FUNDADORES — fotos naturais, sem filtro (AGENTS.md) */}
        <section className="mz-fd" id="fundadores" aria-labelledby="founders-title">
          <div className="mz-wrap">
            <div className="mz-fd-head">
              <h2 id="founders-title" className="mz-serif">
                A identidade nasce de quem está construindo.
              </h2>
              <p className="mz-lead">
                A Morzen também é essa construção diária. Jean e Diego estão presentes nas escolhas, nos detalhes e na
                dedicação que cada projeto exige.
              </p>
            </div>

            <div className="mz-fd-grid">
              {FOUNDERS.map((founder) => (
                <figure key={founder.name} data-v>
                  <div className="mz-fd-photo">
                    <img
                      src={`${founder.image}-1280.webp`}
                      srcset={`${founder.image}-720.webp 720w, ${founder.image}-1280.webp 1280w`}
                      sizes="(max-width: 900px) 100vw, 640px"
                      alt={founder.alt}
                      width={founder.width}
                      height={founder.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: founder.pos }}
                    />
                  </div>
                  <figcaption>
                    <h3>{founder.name}</h3>
                    <p className="mz-fd-role">{founder.role}</p>
                    <p className="mz-fd-bio">{founder.copy}</p>
                    <a
                      className="mz-text-link"
                      href={founder.profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver perfil profissional de ${founder.name} no LinkedIn`}
                    >
                      Ver perfil profissional <ChevronRight aria-hidden="true" />
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* DÚVIDAS */}
        <section className="mz-fq" aria-labelledby="faq-title">
          <div className="mz-wrap mz-fq-grid">
            <div>
              <p className="mz-eyebrow">Dúvidas</p>
              <h2 id="faq-title" className="mz-serif">
                Antes de começar
              </h2>
              <p className="mz-lead">O que costumam perguntar antes da primeira conversa.</p>
            </div>
            <div className="mz-fq-list">
              {FAQ.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <span aria-hidden="true">
                      <ChevronDown />
                    </span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Closing
          title="Acompanhe nossa construção."
          text="Bastidores, aprendizados, rotina e projetos reais. Entre na conversa pelas redes ou conte o que o seu negócio precisa resolver."
        />
      </main>

      <Footer dark />
    </>
  );
}
