/* eslint-disable react/prop-types -- Explorer items and details come from local page content. */
import { useEffect, useId, useRef, useState } from "react";

export default function ServiceExplorer({ items, icons, label, renderDetails, subheadings = false }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef([]);
  const panels = useRef([]);
  const itemCount = items.length;
  const MobileTitle = subheadings ? "h3" : "span";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = panels.current[active]?.animate?.(
      [{ opacity: 0.2, transform: "translateX(20px)" }, { opacity: 1, transform: "none" }],
      { duration: 400, easing: "ease-out" },
    );
    return () => animation?.cancel();
  }, [active]);

  function handleTabKey(event, index) {
    let next;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % itemCount; break;
      case "ArrowUp": next = (index + itemCount - 1) % itemCount; break;
      case "Home": next = 0; break;
      case "End": next = itemCount - 1; break;
      default: return;
    }

    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div className="hidden items-start gap-7 lg:grid lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.45fr)]">
        <div role="tablist" aria-label={label} aria-orientation="vertical" className="grid gap-3">
          {items.map((item, index) => {
            const Icon = icons[index];
            const selected = active === index;
            return (
              <button
                key={item.title}
                ref={(node) => { tabs.current[index] = node; }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${index}`}
                data-reveal={Math.min(index, 3) * 80}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
                className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 motion-reduce:transition-none ${selected ? "border-orange-600 bg-orange-700 text-white shadow-md" : "border-gray-200 bg-white text-gray-900 hover:border-orange-300 hover:bg-orange-50"}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-800">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="flex-1">{item.title}</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none">→</span>
              </button>
            );
          })}
        </div>

        <div className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-br from-white to-orange-50/80 p-8 shadow-sm" data-reveal="160">
          <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 -z-10 h-48 w-48 rounded-full border-[24px] border-orange-100/80" />
          {items.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={item.title}
                ref={(node) => { panels.current[index] = node; }}
                role="tabpanel"
                id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`}
                hidden={active !== index}
                tabIndex={0}
                className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700"
              >
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-800">
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h3 className="mb-4 text-2xl font-bold leading-snug text-gray-900">{item.title}</h3>
                {renderDetails(item)}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-3 lg:hidden">
        {items.map((item, index) => {
          const Icon = icons[index];
          return (
            <details key={item.title} name={id} open={index === 0} className="group rounded-xl border border-orange-100 bg-white shadow-sm open:border-orange-200" data-reveal={Math.min(index, 3) * 75}>
              <summary className="block cursor-pointer list-none rounded-xl p-4 font-semibold text-gray-900 group-open:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-700 [&::-webkit-details-marker]:hidden">
                <MobileTitle className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-800">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="flex-1">{item.title}</span>
                  <span aria-hidden="true" className="shrink-0 text-orange-700 after:content-['+'] group-open:after:content-['−']" />
                </MobileTitle>
              </summary>
              <div className="p-5 motion-safe:group-open:animate-[globaq-service-disclosure_360ms_ease-out]">{renderDetails(item)}</div>
            </details>
          );
        })}
      </div>
    </>
  );
}
