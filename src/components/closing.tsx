import { ChevronRight } from "lucide-preact";
import { Github, Instagram, Linkedin } from "@/components/brand-icons";
import { socialProfiles } from "@/lib/seo";

const SOCIALS = [
  { label: "Instagram", href: socialProfiles.instagram, icon: Instagram },
  { label: "LinkedIn", href: socialProfiles.linkedin, icon: Linkedin },
  { label: "GitHub", href: socialProfiles.github, icon: Github },
];

/** Fechamento escuro que emenda com <Footer dark />. */
export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="mz-end" id="contato" aria-labelledby="close-title">
      <div className="mz-end-sky" aria-hidden="true">
        <img src="/art/codex-sky.webp" alt="" width={1600} height={894} loading="lazy" decoding="async" />
      </div>
      <div className="mz-wrap mz-end-inner">
        <h2 id="close-title">{title}</h2>
        <p className="mz-lead">{text}</p>
        <div className="mz-end-actions">
          <a className="mz-pill-btn is-light" href="/new_project">
            Conversar sobre um projeto <ChevronRight aria-hidden="true" />
          </a>
          <ul className="mz-end-social" aria-label="Redes da Morzen">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
