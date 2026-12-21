import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-preact";
import { useRoute } from "preact-iso";
import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { Sky } from "@/components/sky";
import { areaServed, siteName, siteUrl } from "@/lib/seo";
import { getService, services } from "@/lib/services";
import { ServiceVisual } from "./home/services-tabs";
import { NotFound } from "./not-found";

export function ServicePage() {
  const { params } = useRoute();
  const service = getService(params.slug);

  if (!service) return <NotFound />;

  const serviceUrl = `${siteUrl}/servicos/${service.slug}`;
  const relatedServices = services.filter((item) => item.slug !== service.slug);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${serviceUrl}#service`,
      name: service.title,
      description: service.description,
      url: serviceUrl,
      provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteName, url: siteUrl },
      areaServed,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Morzen", item: siteUrl },
        { "@type": "ListItem", position: 2, name: service.title, item: serviceUrl },
      ],
    },
  ];

  return (
    <>
      <main id="conteudo">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />

        <article>
          <header className="mz-hero mz-svc-hero">
            <Sky />
            <div className="mz-wrap mz-hero-inner">
              <a href="/#servicos" className="mz-svc-back mz-glass">
                <ChevronLeft aria-hidden="true" /> Todos os serviços
              </a>
              <h1>{service.title}</h1>
              <p className="mz-hero-lead">{service.introduction}</p>
              <div className="mz-hero-actions">
                <a className="mz-btn-light mz-glass is-light" href="/new_project">
                  Conversar sobre um projeto <ChevronRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </header>

          <section className="mz-svc-show" aria-labelledby="outcomes-title">
            <div className="mz-wrap">
              <div className="mz-pan is-on">
                <ServiceVisual key={service.slug} slug={service.slug} active />
                <div className="mz-pan-copy">
                  <p className="mz-eyebrow">O que buscamos melhorar</p>
                  <h2 id="outcomes-title">Menos ruído entre a necessidade e o resultado.</h2>
                  <ul>
                    {service.outcomes.map((outcome) => (
                      <li key={outcome}>
                        <Check aria-hidden="true" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mz-pr mz-svc-how" aria-labelledby="how-title">
            <div className="mz-wrap">
              <div className="mz-pr-head">
                <p className="mz-eyebrow">Como construímos</p>
                <h2 id="how-title" className="mz-serif">
                  O contexto vem antes da tecnologia.
                </h2>
              </div>
              <ol className="mz-svc-steps">
                {service.approach.map((step, index) => (
                  <li key={step}>
                    <span className="mz-step-node is-on" aria-hidden="true">
                      {index + 1}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="mz-fq is-paper" aria-labelledby="faq-title">
            <div className="mz-wrap mz-fq-grid">
              <div>
                <p className="mz-eyebrow">Perguntas frequentes</p>
                <h2 id="faq-title" className="mz-serif">
                  O que costumam nos perguntar
                </h2>
              </div>
              <div className="mz-fq-list" key={service.slug}>
                {service.faq.map((item) => (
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

          <aside className="mz-svc-related" aria-labelledby="related-services">
            <div className="mz-wrap">
              <h2 id="related-services" className="mz-eyebrow">
                Outros caminhos que podemos construir
              </h2>
              <nav aria-label="Outros serviços">
                {relatedServices.map((item) => (
                  <a key={item.slug} href={`/servicos/${item.slug}`}>
                    <span>{item.title}</span>
                    <i aria-hidden="true">
                      <ChevronRight />
                    </i>
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </article>

        <Closing
          title="Conte o que precisa funcionar melhor."
          text="A conversa começa pelo problema, pelo momento do negócio e por quem vai usar a solução."
        />
      </main>

      <Footer dark />
    </>
  );
}
