/* eslint-disable react/prop-types -- Accordion copy is supplied by the laboratory pages. */
import { FiChevronDown } from "react-icons/fi";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";

export default function LaboratoryAccordion({ title: heading, children }) {
  return (
    <details className="group rounded-xl border border-gray-200 bg-white open:border-orange-200">
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-gray-900 hover:bg-orange-50 [&::-webkit-details-marker]:hidden ${focus}`}>
        <h3>{heading}</h3>
        <FiChevronDown aria-hidden="true" className="size-5 shrink-0 text-orange-700 group-open:rotate-180 motion-safe:transition-transform" />
      </summary>
      <div className="px-5 pb-4">{children}</div>
    </details>
  );
}
