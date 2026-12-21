import { Check, ChevronLeft, Clock, Eye, MapPin } from "lucide-preact";
import { useCallback, useEffect, useRef, useState } from "preact/hooks";
import { Sky } from "@/components/sky";
import { FormContactStep } from "./form-contact-step";
import { FormProjectStep } from "./form-project-step";
import { FormQualifyStep } from "./form-qualify-step";
import { type Project, projects, unknownProject } from "./projects";
import { type Answers, emptyAnswers } from "./qualify";

const storageKey = "morzen-new-project";
const totalSteps = 5;

const STEP_LABELS = ["Ideia", "Momento", "Prazo", "Contexto", "Contato"] as const;

function findProject(id: string): Project | undefined {
  if (id === unknownProject.id) return unknownProject;
  return projects.find((project) => project.id === id);
}

export function NewProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const hydratedRef = useRef(false);
  const didNavigateRef = useRef(false);
  const mainRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          if (parsed.answers && typeof parsed.answers === "object") {
            setAnswers((prev) => ({ ...prev, ...parsed.answers }));
          }
          if (typeof parsed.step === "number" && parsed.step >= 1 && parsed.step <= totalSteps) {
            setCurrentStep(parsed.step);
          }
        }
      }
    } catch {}
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ step: currentStep, answers }));
    } catch {}
  }, [currentStep, answers]);

  // Move foco para o título da etapa ao avançar/voltar (acessibilidade sem aria-live ruidoso).
  useEffect(() => {
    if (!didNavigateRef.current) return;
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }, [currentStep]);

  const updateAnswers = (patch: Partial<Answers>) => setAnswers((prev) => ({ ...prev, ...patch }));

  const goToStep = (next: number) => {
    didNavigateRef.current = true;
    setCurrentStep(next);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // em telas estreitas a capa fica em cima: volta para o começo das perguntas, não da página
    const top = mainRef.current ? mainRef.current.getBoundingClientRect().top + window.scrollY : 0;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  const handleNext = () => goToStep(Math.min(currentStep + 1, totalSteps));
  const handleBack = () => goToStep(Math.max(currentStep - 1, 1));

  const clearSaved = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey);
    } catch {}
  }, []);

  const selectedProject = findProject(answers.projectId);

  return (
    <main id="conteudo" className="mz-np">
      <aside className="mz-side">
        <Sky />

        <div className="mz-side-top">
          <a className="mz-np-brand" href="/" aria-label="Voltar para o site da Morzen">
            <img src="/morzen_mark.png" alt="" width={36} height={23} />
            <span className="mz-brand-name">Morzen</span>
          </a>
          <a className="mz-np-back mz-glass" href="/">
            <ChevronLeft aria-hidden="true" /> Voltar ao site
          </a>
        </div>

        <div className="mz-side-body">
          <h1>Vamos construir algo importante</h1>
          <p className="mz-side-copy">
            Cinco passos rápidos, quase tudo com um clique. Assim a primeira conversa já começa no seu contexto.
          </p>
          <ul className="mz-side-list">
            <li>
              <Clock aria-hidden="true" /> Resposta em até 1 dia útil
            </li>
            <li>
              <MapPin aria-hidden="true" /> Todo o Brasil e, presencialmente, o Vale do Paraíba
            </li>
            <li>
              <Eye aria-hidden="true" /> Você acompanha cada etapa da construção
            </li>
          </ul>

          <div className="mz-who">
            <div className="mz-faces">
              <img src="/jean_about_pic.webp" alt="Jean Patrick" width={48} height={48} />
              <img src="/diego_about_pic.webp" alt="Diego Rezende" width={48} height={48} />
            </div>
            <div>
              <p>Jean &amp; Diego</p>
              <span>Fundadores, sem intermediários</span>
            </div>
          </div>
        </div>
      </aside>

      <section ref={mainRef} className="mz-main" aria-label={`Etapa ${currentStep} de ${totalSteps}`}>
        <div className="mz-main-in">
          <div
            className="mz-np-steps"
            role="navigation"
            aria-label={`Progresso: etapa ${currentStep} de ${totalSteps}`}
          >
            {STEP_LABELS.map((label, i) => {
              const num = i + 1;
              const isDone = num < currentStep;
              const isOn = num === currentStep;
              return (
                <button
                  key={label}
                  type="button"
                  className={isDone ? "is-done" : isOn ? "is-on" : undefined}
                  disabled={!isDone}
                  aria-current={isOn ? "step" : undefined}
                  aria-label={`Etapa ${num}: ${label}`}
                  onClick={() => isDone && goToStep(num)}
                >
                  <span className="n">{isDone ? <Check aria-hidden="true" /> : num}</span>
                  <span className="l">{label}</span>
                </button>
              );
            })}
          </div>

          {currentStep === 1 && (
            <FormProjectStep
              onProjectSelect={(project) => updateAnswers({ projectId: project.id })}
              selectedId={answers.projectId}
              handleNext={handleNext}
              total={totalSteps}
              headingRef={headingRef}
            />
          )}

          {(currentStep === 2 || currentStep === 3 || currentStep === 4) && (
            <FormQualifyStep
              step={currentStep}
              total={totalSteps}
              answers={answers}
              onChange={updateAnswers}
              handleNext={handleNext}
              handleBack={handleBack}
              headingRef={headingRef}
            />
          )}

          {currentStep === 5 && (
            <FormContactStep
              selectedProject={selectedProject}
              answers={answers}
              handleBack={handleBack}
              onSent={clearSaved}
              total={totalSteps}
              headingRef={headingRef}
            />
          )}
        </div>
      </section>
    </main>
  );
}
