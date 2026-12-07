/* eslint-disable react/prop-types -- Audit steps come from local page content. */
import { useEffect, useId, useRef, useState } from "react";

export default function AuditProcessDiagram({ id, title, steps, intro, renderStep }) {
  const [activeStep, setActiveStep] = useState(0);
  const [mobileStep, setMobileStep] = useState(0);
  const instanceId = useId();
  const stepRefs = useRef([]);
  const panelRefs = useRef([]);
  const mobilePanelRefs = useRef([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    panelRefs.current[activeStep]?.animate?.(
      [{ opacity: 0.35, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 300, easing: "ease-out" }
    );
  }, [activeStep]);

  useEffect(() => {
    if (mobileStep === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    mobilePanelRefs.current[mobileStep]?.animate?.(
      [{ opacity: 0.35 }, { opacity: 1 }],
      { duration: 250, easing: "ease-out" }
    );
  }, [mobileStep]);

  const handleStepKey = (event, index) => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % steps.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + steps.length) % steps.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = steps.length - 1;
    else return;
    event.preventDefault();
    setActiveStep(next);
    stepRefs.current[next]?.focus();
  };

  return (
    <section id={id} data-landing-section className="scroll-mt-44 overflow-hidden border-y border-orange-100 bg-gradient-to-br from-orange-50/60 via-white to-gray-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 data-reveal className="mb-10 max-w-4xl text-3xl font-bold leading-tight tracking-tight lg:text-4xl">{title}</h2>
        {intro && <div className="mb-6 max-w-4xl">{intro}</div>}

        {/* Desktop: connected steps and one persistent detail panel. */}
        <div className="hidden lg:block">
          <div role="tablist" aria-label="Audit process steps" aria-orientation="horizontal" className="grid gap-4" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            {steps.map((card, index) => (
              <div key={card.title} className="relative min-w-0" data-reveal data-delay={index * 90}>
                {index < steps.length - 1 && (
                  <svg aria-hidden="true" viewBox="0 0 100 16" preserveAspectRatio="none" className={`pointer-events-none absolute top-7 left-[calc(50%+42px)] h-4 w-[calc(100%-68px)] transition-colors duration-300 motion-reduce:transition-none ${activeStep === index + 1 ? "text-orange-600" : "text-orange-200"}`}>
                    <path d="M0 8H96M90 2l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
                  </svg>
                )}
                <button
                  type="button" role="tab"
                  id={`${instanceId}-step-${index}`}
                  aria-controls={`${instanceId}-step-panel-${index}`}
                  aria-selected={activeStep === index}
                  tabIndex={activeStep === index ? 0 : -1}
                  ref={(element) => { stepRefs.current[index] = element; }}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveStep(index); }}
                  onClick={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  onKeyDown={(event) => handleStepKey(event, index)}
                  className="group flex w-full flex-col items-center gap-5 rounded-xl px-2 pb-4 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700"
                >
                  <span className={`relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border transition-all duration-300 motion-reduce:transition-none ${activeStep === index ? "border-orange-600 bg-orange-600 text-white shadow-lg shadow-orange-600/20" : "border-orange-200 bg-white text-orange-700 group-hover:border-orange-400 group-hover:bg-orange-50"}`}><AuditProcessIcon step={index} className="h-8 w-8" /></span>
                  <span className={`text-sm font-semibold leading-relaxed transition-colors ${activeStep === index ? "text-orange-800" : "text-gray-700"}`}>{card.title}</span>
                </button>
              </div>
            ))}
          </div>
          <div className="mt-7 rounded-2xl border border-orange-200 bg-white p-8 shadow-lg shadow-orange-950/5 xl:p-10" data-reveal data-delay="150">
            {steps.map((card, index) => (
              <div key={card.title} role="tabpanel" id={`${instanceId}-step-panel-${index}`} aria-labelledby={`${instanceId}-step-${index}`} hidden={activeStep !== index} ref={(element) => { panelRefs.current[index] = element; }} tabIndex={0} className="min-h-[210px] rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">
                <div className="mb-5 flex items-center gap-4"><span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><AuditProcessIcon step={index} className="h-6 w-6" /></span><h3 className="text-xl font-bold leading-snug text-gray-800">{card.title}</h3></div>
                <div className="max-w-5xl [&_p]:text-[15px] [&_p:last-child]:mb-0">{renderStep(card)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/tablet: a vertical timeline with one expandable step. */}
        <div className="lg:hidden">
          {steps.map((card, index) => (
            <div key={card.title} data-reveal className="relative pb-5 last:pb-0">
              {index < steps.length - 1 && <span aria-hidden="true" className="absolute top-12 bottom-0 left-[22px] w-px bg-orange-200"><svg viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute -left-[5px] bottom-2 h-2 w-3 text-orange-400"><path d="m1 1 5 5 5-5" /></svg></span>}
              <div className="relative flex items-start gap-3">
                <span aria-hidden="true" className={`z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${mobileStep === index ? "border-orange-600 bg-orange-600 text-white" : "border-orange-200 bg-white text-orange-700"}`}><AuditProcessIcon step={index} className="h-6 w-6" /></span>
                <div className={`min-w-0 flex-1 overflow-hidden rounded-xl border bg-white ${mobileStep === index ? "border-orange-300 shadow-md shadow-orange-950/5" : "border-gray-200"}`}>
                  <h3><button type="button" id={`${instanceId}-mobile-step-${index}`} aria-controls={`${instanceId}-mobile-step-panel-${index}`} aria-expanded={mobileStep === index} onClick={() => setMobileStep(mobileStep === index ? null : index)} className={`flex w-full items-center gap-3 p-4 text-left text-sm font-semibold leading-relaxed focus-visible:outline-2 focus-visible:outline-orange-700 sm:p-5 ${mobileStep === index ? "bg-orange-50 text-orange-800" : "text-gray-800"}`}><span className="flex-1">{card.title}</span><span aria-hidden="true" className="text-xl">{mobileStep === index ? "−" : "+"}</span></button></h3>
                  <div role="region" id={`${instanceId}-mobile-step-panel-${index}`} aria-labelledby={`${instanceId}-mobile-step-${index}`} hidden={mobileStep !== index} ref={(element) => { mobilePanelRefs.current[index] = element; }} className="px-4 pt-4 pb-2 sm:px-5 [&_p]:text-sm">{renderStep(card)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditProcessIcon({ step, className = "h-6 w-6" }) {
  const paths = [
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
    "M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 2h6v4H9ZM8 11h8M8 15h8M8 19h5",
    "M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15ZM16 16l5 5M7 10l2 2 4-4",
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 17v-3M12 17v-5M16 17v-2",
    "M3 17l6-6 4 4 8-10M15 5h6v6M3 22h18",
  ];
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[step] || paths[0]} /></svg>;
}
