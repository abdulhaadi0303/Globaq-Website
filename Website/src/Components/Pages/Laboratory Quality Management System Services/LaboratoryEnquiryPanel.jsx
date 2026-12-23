/* eslint-disable react/prop-types -- Enquiry text and labels are supplied by the laboratory pages. */
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight, FiMessageSquare } from "react-icons/fi";
import ServiceLinkedCopy from "../ServiceLinkedCopy";
import laboratory from "./landing-content.json";
import { trackLaboratoryContact } from "./laboratoryTracking";

const { email, phone } = laboratory.enquiry;
const tel = phone.replaceAll(" ", "");
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";
const textLink = `font-semibold text-gray-900 underline decoration-orange-500/80 underline-offset-4 hover:text-orange-800 ${focus}`;
const button = `flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold leading-snug motion-safe:transition-colors ${focus}`;

export default function LaboratoryEnquiryPanel({ body, enquiryHref, actionLabel, whatsappLabel, whatsappMessage }) {
  const whatsapp = `https://wa.me/${tel.slice(1)}?${new URLSearchParams({ text: whatsappMessage })}`;
  const openWhatsApp = () => trackLaboratoryContact("whatsapp");
  const contactLinks = [
    { label: email, to: `mailto:${email}` },
    { label: "WhatsApp", to: whatsapp, onClick: openWhatsApp },
    { label: phone, to: `tel:${tel}`, onClick: () => trackLaboratoryContact("phone") },
    { label: "enquiry form", to: enquiryHref },
  ];

  return (
    <div data-reveal className="grid rounded-2xl border border-orange-200 bg-white shadow-lg shadow-orange-950/5 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.55fr)]">
      <div className="flex min-w-0 items-start gap-4 p-5 sm:p-7 lg:items-center lg:p-8">
        <span aria-hidden="true" className="hidden size-11 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange-800 sm:grid">
          <FiMessageSquare className="size-5" />
        </span>
        <p className="min-w-0 max-w-2xl wrap-anywhere text-base leading-relaxed text-gray-700">
          <ServiceLinkedCopy text={body} links={contactLinks} className={textLink} />
        </p>
      </div>

      <div className="grid content-center gap-2.5 rounded-b-2xl border-t border-orange-100 bg-orange-50/70 p-4 sm:px-7 sm:py-5 lg:rounded-l-none lg:rounded-r-2xl lg:border-t-0 lg:border-l lg:p-6">
        <Link to={enquiryHref} className={`${button} bg-orange-700 text-white hover:bg-orange-800`}>
          <span>{actionLabel}</span><FiArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
        <a href={whatsapp} onClick={openWhatsApp} className={`${button} border border-orange-200 bg-white text-gray-900 hover:border-orange-300 hover:bg-orange-50`}>
          <span>{whatsappLabel}</span><FaWhatsapp aria-hidden="true" className="size-5 shrink-0 text-green-700" />
        </a>
      </div>
    </div>
  );
}
