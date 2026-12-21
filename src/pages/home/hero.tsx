import { ChevronRight } from "lucide-preact";
import { Github, Instagram, Linkedin } from "@/components/brand-icons";
import { Sky } from "@/components/sky";
import { socialProfiles } from "@/lib/seo";

const SOCIALS = [
  { label: "Instagram", href: socialProfiles.instagram, icon: Instagram },
  { label: "LinkedIn", href: socialProfiles.linkedin, icon: Linkedin },
  { label: "GitHub", href: socialProfiles.github, icon: Github },
];

export function Hero() {
  return (
    <section className="mz-hero" aria-labelledby="hero-title">
      <Sky />

      <div className="mz-wrap mz-hero-inner">
        <div className="mz-hero-icon mz-glass" aria-hidden="true">
          <img src="/morzen_mark.png" alt="" width={48} height={31} />
        </div>

        <h1 id="hero-title">Sistemas, sites e aplicativos para empresas, construídos com você.</h1>

        <p className="mz-hero-lead">Entendemos o problema, construímos junto e mostramos cada etapa.</p>

        <div className="mz-hero-actions">
          <a className="mz-btn-light mz-glass is-light" href="/new_project">
            Conversar sobre um projeto <ChevronRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mz-hero-social">
        <ul aria-label="Redes da Morzen">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
