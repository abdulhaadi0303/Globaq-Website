/* eslint-disable react/prop-types -- Detail sections receive validated local page content. */
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiChevronDown, FiClock, FiMessageCircle, FiPhone } from "react-icons/fi";
import SEO from "../../SEO";
import PageSchema from "../../PageSchema";
import CoverageCards from "../CoverageCards";
import ServiceHero from "../ServiceHero";
import ServiceSection from "../ServiceSection";
import useServiceReveals from "../useServiceReveals";
import { consultancyServices, getConsultancyEnquiryHref } from "./consultancyLinks";
import landing from "./content.json";
import detailContent from "./detail-content.json";

const siteUrl = "https://globaqksa.com";
const whiteFocus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";
const textLink = `font-semibold text-orange-800 underline-offset-4 hover:underline ${focus}`;
const phone = landing.enquiry.phone.replaceAll(" ", "");
const servicesById = new Map(consultancyServices.map((service) => [service.id, service]));

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "consultancy-services", label: "Consultancy Services" },
  { id: "implementation", label: "Implementation" },
  { id: "benefits", label: "Benefits" },
  { id: "frequently-asked-questions", label: "FAQs" },
];

function Checklist({ items }) {
  return (
    <ul className="space-y-4">
      {items.map(({ title, body }) => (
        <li key={title} className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-800">
            <FiCheck aria-hidden="true" className="size-4" />
          </span>
          <div>
            <strong className="block leading-snug text-gray-900">{title}</strong>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ISOConsultancyDetail({ service }) {
  const pageRef = useServiceReveals();
  const { id, detailPath } = service;
  const page = detailContent[id];
  const { interactiveCards, overview, audience, scope, process, timeline, benefits, credentials, related, faqs, enquiry } = page;
  const standard = page.standard ?? service.standard;
  const consultation = page.consultation ?? {
    label: `Get a Free ${standard} Gap Call`,
    subject: `${standard} gap assessment`,
  };
  const processAside = timeline ?? process.note;
  const proposal = getConsultancyEnquiryHref(`${standard} consultancy proposal`);
  const whatsapp = `https://wa.me/${phone.slice(1)}?${new URLSearchParams({ text: `Hello GLOBAQ, I would like to ask about ${standard} consultancy.` })}`;
  const breadcrumbs = [
    { label: "Home", to: "/" },
    { label: "ISO Consultancy", to: landing.path },
    { label: standard, to: detailPath },
  ];

  return (
    <article ref={pageRef} className="bg-white pt-[max(0px,calc(var(--site-header-height,80px)-80px))] text-base leading-relaxed text-gray-700">
      <SEO title={page.metaTitle} description={page.metaDescription} path={detailPath} />
      <PageSchema id={`page-schema-${id}-consultancy`} data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: page.title,
            description: page.metaDescription,
            url: siteUrl + detailPath,
            provider: { "@type": "LocalBusiness", name: "GLOBAQ KSA", url: siteUrl },
            areaServed: { "@type": "Country", name: "Saudi Arabia" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map(({ label, to }, index) => ({
              "@type": "ListItem", position: index + 1, name: label, item: siteUrl + to,
            })),
          },
          {
            "@type": "FAQPage",
            mainEntity: faqs.items.map(({ question, answer }) => ({
              "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ],
      }} />

      <ServiceHero
        title={page.title}
        titleAccentClassName="whitespace-nowrap"
        tagline={page.tagline}
        image={{ ...page.heroImage, fetchPriority: "high" }}
        primaryAction={{ to: getConsultancyEnquiryHref(consultation.subject), label: consultation.label }}
        explore={{ href: "#consultancy-enquiry", label: "Request a Quote" }}
        breadcrumb={
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {breadcrumbs.map(({ label, to }, index) => (
              <li key={to} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {to === detailPath ? <span aria-current="page">{label}</span> : <Link to={to} className={textLink}>{label}</Link>}
              </li>
            ))}
          </ol>
        }
      >
        <p className="max-w-2xl">{page.intro}</p>
      </ServiceHero>

      <nav aria-label="On this page" className="border-b border-orange-100 bg-white">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 py-4 sm:px-8">
          {sectionLinks.map(({ id: sectionId, label }) => (
            <li key={sectionId}>
              <a href={`#${sectionId}`} className={`inline-flex min-h-11 items-center rounded-lg border border-orange-200 bg-orange-50 px-4 py-2 text-sm hover:border-orange-400 hover:bg-orange-100 motion-safe:transition-colors ${textLink}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ServiceSection id="overview" title={overview.title}>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div data-reveal className="space-y-4 border-l-4 border-orange-500 pl-5 leading-relaxed sm:pl-6">
            {overview.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a href={overview.reference.href} className={`inline-flex items-center gap-2 text-sm ${textLink}`}>
              {overview.reference.label}<FiArrowRight aria-hidden="true" />
            </a>
          </div>
          <div data-reveal="100" className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5 sm:p-7">
            <h3 className="mb-5 text-xl font-bold text-gray-900">{audience.title}</h3>
            <Checklist items={audience.items} />
          </div>
        </div>
      </ServiceSection>

      <ServiceSection id="consultancy-services" title={scope.title} background="border-y border-orange-100 bg-linear-to-br from-gray-50 via-white to-orange-50/60">
        {interactiveCards ? (
          <>
            <p className="mb-5 text-sm">Select a card to see what’s included.</p>
            <CoverageCards
              cards={scope.items}
              subheadings
              columnClasses={scope.items.length > 6 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}
            />
          </>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {scope.items.map(({ title, body }, index) => (
              <li
                key={title}
                data-reveal={(index % 4) * 65}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-orange-200 hover:shadow-md motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:p-6"
              >
                <h3 className="border-l-2 border-orange-500 pl-3 text-lg font-bold leading-snug text-gray-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        )}
      </ServiceSection>

      <ServiceSection id="implementation" title={process.title}>
        <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
          <ol className="grid gap-3 sm:grid-cols-2">
            {process.steps.map(({ title, body }, index) => (
              <li
                key={title}
                data-reveal={(index % 2) * 80}
                className={`group flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50/60 p-4 sm:p-5 ${interactiveCards ? "hover:border-orange-300 hover:bg-orange-100 motion-safe:transition-colors motion-safe:duration-200" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-full bg-orange-100 text-sm font-bold text-orange-900 ${interactiveCards ? "group-hover:bg-orange-700 group-hover:text-white motion-safe:transition-colors motion-safe:duration-200" : ""}`}
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold leading-snug text-gray-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal="120" className="group overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-lg shadow-orange-950/10">
            {process.image && (
              <figure className="overflow-hidden">
                <img {...process.image} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]" />
              </figure>
            )}
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold leading-snug text-gray-900">{processAside.title}</h3>
              {timeline && (
                <>
                  <p className="mt-4 flex items-center gap-2 text-2xl font-bold tracking-tight text-orange-800">
                    <FiClock aria-hidden="true" className="size-5 shrink-0" />{timeline.estimate}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">{timeline.context}</p>
                </>
              )}
              <p className="mt-3 text-sm leading-relaxed">{processAside.body}</p>
            </div>
          </div>
        </div>
      </ServiceSection>

      <ServiceSection id="benefits" title={benefits.title} background="border-y border-gray-200 bg-gray-50">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div data-reveal className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7"><Checklist items={benefits.items} /></div>
          <div data-reveal="100" className="rounded-2xl border border-orange-200 bg-linear-to-br from-orange-50 to-white p-5 sm:p-7">
            <h3 className="mb-5 text-xl font-bold text-gray-900">{credentials.title}</h3>
            {credentials.items ? <Checklist items={credentials.items} /> : <p>{credentials.body}</p>}
          </div>
        </div>
        <nav aria-label={related.title} data-reveal className="mt-9 border-t border-gray-200 pt-6">
          <h3 className="text-xl font-bold text-gray-900">{related.title}</h3>
          <p className="mt-2 max-w-3xl">{related.intro}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.services.map((relatedId) => {
              const { standard: relatedStandard, title, detailPath: path, link } = servicesById.get(relatedId);
              return (
                <li key={relatedId}>
                  <Link to={path ?? link?.to ?? `${landing.path}#${relatedId}`} className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-orange-200 bg-white px-4 py-2 text-sm hover:bg-orange-50 ${textLink}`}>
                    {relatedStandard} {title}<FiArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </ServiceSection>

      <ServiceSection id="frequently-asked-questions" title={faqs.title}>
        <div className="max-w-4xl space-y-3">
          {faqs.items.map(({ question, answer, reference }, index) => (
            <details key={question} data-reveal={(index % 3) * 60} className="group rounded-xl border border-gray-200 bg-white hover:border-orange-200 open:border-orange-200 motion-safe:transition-colors">
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-gray-900 marker:content-none [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}<FiChevronDown aria-hidden="true" className="size-5 shrink-0 text-orange-800 group-open:rotate-180 motion-safe:transition-transform" />
              </summary>
              <div className="px-5 pb-4 motion-safe:group-open:animate-[globaq-service-disclosure_250ms_ease-out_both]">
                <p>{answer}</p>
                {reference && <a href={reference.href} className={`mt-2 inline-block text-sm ${textLink}`}>{reference.label}</a>}
              </div>
            </details>
          ))}
        </div>
      </ServiceSection>

      <section id="consultancy-enquiry" className="scroll-mt-44 border-t border-orange-100 bg-orange-50/70 px-5 py-12 sm:px-8 lg:py-16">
        <div data-reveal className="mx-auto max-w-7xl rounded-2xl bg-linear-to-br from-gray-950 via-gray-900 to-orange-950 p-6 text-white shadow-lg sm:p-9 lg:p-12">
          <h2 className="text-3xl font-bold tracking-tight">{enquiry.title}</h2>
          <p className="mt-3 text-orange-100">{enquiry.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={proposal} className={`inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange-700 px-5 py-3 text-sm font-semibold hover:bg-orange-800 ${whiteFocus}`}>
              Request {standard} Proposal<FiArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
            <a href={whatsapp} className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10 ${whiteFocus}`}>
              <FiMessageCircle aria-hidden="true" className="size-4 shrink-0" />WhatsApp Us
            </a>
          </div>
          <address className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm not-italic text-orange-100">
            <a href={`tel:${phone}`} className={`inline-flex items-center gap-2 hover:underline ${whiteFocus}`}><FiPhone aria-hidden="true" />{landing.enquiry.phone}</a>
            <a href={`mailto:${landing.enquiry.email}`} className={`hover:underline ${whiteFocus}`}>{landing.enquiry.email}</a>
          </address>
        </div>
      </section>
    </article>
  );
}
