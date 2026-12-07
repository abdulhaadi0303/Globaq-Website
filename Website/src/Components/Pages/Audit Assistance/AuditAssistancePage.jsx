/* eslint-disable react/prop-types -- The page structure comes from the local content file. */
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiCheckSquare, FiClipboard, FiGlobe, FiMail, FiPhone, FiShield } from "react-icons/fi";
import SEO from "../../SEO";
import PageSchema from "../../PageSchema";
import AuditProcessDiagram from "../AuditProcessDiagram";
import CoverageCards from "../CoverageCards";
import ServiceExplorer from "../ServiceExplorer";
import ServiceHero from "../ServiceHero";
import ServiceSection from "../ServiceSection";
import useServiceReveals from "../useServiceReveals";
import { enquiry, landing, services as auditServices } from "./content.json";

const siteUrl = "https://globaqksa.com";
const enquiryPath = "/ContactUs";
const container = "mx-auto max-w-7xl px-5 sm:px-8";
const textLink = "rounded-sm font-semibold text-orange-800 underline underline-offset-4 hover:text-orange-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";
const tinted = "border-y border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-gray-50";
const serviceIcons = [FiClipboard, FiShield, FiCheckSquare];
const serviceCards = Object.values(auditServices);
const relatedServices = [
  { title: "ISO Consultancy", to: "/ISOConsultancy" },
  { title: "Vendor Assessment", to: "/services/management-system-audits-saudi-arabia/vendor-assessment/" },
  { title: "Laboratory Accreditation Support", to: "/LaboratoryQualityManagementSystemServices/SupportforAccreditationProcess" },
];
const sectionLabels = {
  "audit-readiness": "Overview",
  "audit-assistance-services": "Services",
  "management-systems": "Management systems",
  "audit-readiness-process": "Our process",
  "why-choose-globaq": "Why GLOBAQ",
  "audit-assistance-faqs": "FAQs",
  "effective-internal-audits": "Overview",
  "internal-audit-services": "What we provide",
  "who-can-benefit": "Who can benefit?",
  "internal-audit-outcomes": "Outcomes and FAQs",
};

function trackAuditContact(service, method) {
  window.dataLayer ||= [];
  window.dataLayer.push({ event: "audit_contact_click", audit_service: service, contact_method: method });
}

function AuditServiceLinks({ services }) {
  return (
    <nav aria-label="Audit Assistance services" className="grid gap-3">
      {services.map(({ title, link }, index) => {
        const Icon = serviceIcons[index];
        return (
          <Link key={title} to={link.to} data-reveal={index * 100} className="group flex items-center gap-4 rounded-xl border border-orange-600 bg-orange-700 p-4 text-sm font-semibold text-white shadow-sm hover:border-orange-800 hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 motion-safe:transition motion-safe:hover:-translate-y-1 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-orange-800"><Icon aria-hidden="true" className="h-5 w-5" /></span>
            <span className="flex-1">{title}</span>
            <FiArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        );
      })}
    </nav>
  );
}

function AuditServiceDetails({ service }) {
  return (
    <p>
      {service.body}{" "}
      <Link to={service.link.to} className={`mt-4 flex w-fit items-center gap-2 ${textLink}`}>
        {service.link.text}<FiArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
      </Link>
    </p>
  );
}

function AuditFaqs({ faqs }) {
  return (
    <div className="grid max-w-5xl gap-3">
      {faqs.map(({ question, answer, relatedLink }) => {
        const [before, after] = relatedLink ? answer.split(relatedLink.text) : [answer];

        return (
          <details key={question} data-reveal className="group rounded-xl border border-gray-200 bg-white shadow-sm open:border-orange-200">
            <summary className="block cursor-pointer list-none rounded-xl p-5 font-semibold leading-snug text-gray-900 group-open:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-700 [&::-webkit-details-marker]:hidden">
              <h3 className="flex items-center justify-between gap-4">
                {question}
                <span aria-hidden="true" className="shrink-0 text-xl text-orange-700 after:content-['+'] group-open:after:content-['−']" />
              </h3>
            </summary>
            <p className="!mb-0 p-5 motion-safe:group-open:animate-[globaq-service-disclosure_360ms_ease-out]">
              {before}{relatedLink && <Link to={relatedLink.to} className={textLink}>{relatedLink.text}</Link>}{after}
            </p>
          </details>
        );
      })}
    </div>
  );
}

function AuditEnquiry({ title, service }) {
  const contactLink = "group flex min-w-0 items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-orange-900 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 motion-safe:transition-colors";
  const contactIcon = "h-5 w-5 shrink-0 text-orange-700";

  return (
    <section id="request-audit-assistance" aria-labelledby="request-audit-assistance-title" className="scroll-mt-44 border-t border-orange-100 bg-orange-50/60 py-14 lg:py-20">
      <div className={container}>
        <div data-reveal className="grid overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-xl shadow-orange-950/5 lg:grid-cols-[1.5fr_1fr]">
          <div className="bg-gradient-to-br from-orange-100 via-orange-50 to-white p-6 sm:p-9 lg:p-12">
            <span aria-hidden="true" className="mb-5 block h-1 w-14 rounded-full bg-orange-500" />
            <h2 id="request-audit-assistance-title" className="text-3xl font-bold leading-tight tracking-tight text-gray-900 lg:text-4xl">{title}</h2>
            <p className="mt-3 !mb-0 text-base sm:text-lg">{enquiry.text}</p>
            <Link to={enquiryPath} className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-lg border border-orange-700 bg-orange-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:border-orange-800 hover:bg-orange-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 motion-safe:transition motion-safe:hover:-translate-y-0.5 sm:w-fit">
              {enquiry.linkText}
              <FiArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </div>

          <address aria-label="GLOBAQ contact details" className="grid content-center gap-2 border-t border-orange-100 p-5 not-italic sm:px-8 lg:border-t-0 lg:border-l lg:px-10">
            <a href={`mailto:${enquiry.email}`} className={contactLink} onClick={() => trackAuditContact(service, "email")}>
              <FiMail aria-hidden="true" className={contactIcon} />
              <span className="wrap-anywhere group-hover:underline group-hover:underline-offset-4">{enquiry.email}</span>
            </a>
            <a href={`tel:${enquiry.phone.replaceAll(" ", "")}`} className={contactLink} onClick={() => trackAuditContact(service, "phone")}>
              <FiPhone aria-hidden="true" className={contactIcon} />
              <span className="wrap-anywhere group-hover:underline group-hover:underline-offset-4">{enquiry.phone}</span>
            </a>
            <Link to="/" className={contactLink}>
              <FiGlobe aria-hidden="true" className={contactIcon} />
              <span className="wrap-anywhere group-hover:underline group-hover:underline-offset-4">{enquiry.website}</span>
            </Link>
          </address>
        </div>
      </div>
    </section>
  );
}

export default function AuditAssistancePage({ content, image, service = "general" }) {
  const pageRef = useServiceReveals();
  const pageUrl = `${siteUrl}${content.path}`;
  const services = content.sections.find(({ id }) => id === "audit-assistance-services");
  const breadcrumbs = [
    { name: "Home", path: "/" },
    ...(service === "internal" ? [{ name: "Audit Assistance", path: landing.path }] : []),
    { name: service === "internal" ? auditServices.internal.title : "Audit Assistance", path: content.path },
  ];

  return (
    <article ref={pageRef} className="bg-white pt-[76px] text-base leading-relaxed text-gray-800 max-md:pt-[50px] [&_p]:mb-4 [&_p]:text-gray-600">
      <SEO title={content.metaTitle} description={content.metaDescription} path={content.path} />
      <PageSchema id="page-schema-audit-assistance" data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: content.title,
        description: content.metaDescription,
        url: pageUrl,
        provider: { "@type": "LocalBusiness", name: "GLOBAQ KSA", url: siteUrl },
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
      }} />
      <PageSchema id="page-schema-audit-breadcrumb" data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map(({ name, path }, index) => ({
          "@type": "ListItem", position: index + 1, name, item: `${siteUrl}${path}`,
        })),
      }} />
      <ServiceHero
        title={content.title}
        tagline={content.tagline}
        image={image}
        primaryAction={{ to: enquiryPath, label: content.cta }}
        explore={services && { href: `#${services.id}`, label: services.title }}
        breadcrumb={
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {breadcrumbs.map(({ name, path }, index) => (
              <li key={path} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="text-gray-500">/</span>}
                {path === content.path ? <span aria-current="page">{name}</span> : <Link to={path} className={textLink}>{name}</Link>}
              </li>
            ))}
          </ol>
        }
      >
        <p>{content.intro}</p>
      </ServiceHero>

      <nav aria-label="On this page" className={container}>
        <ul className="flex flex-wrap gap-2 border-b border-gray-200 py-5">
          {content.sections.map(({ id, title }, index) => (
            <li key={id} data-reveal={(index % 3) * 65}>
              <a href={`#${id}`} className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 motion-safe:transition-colors">
                {sectionLabels[id] ?? title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {content.sections.map(({ id, title, body, cards, ordered, faqTitle, faqs }, index) => {
        if (ordered) {
          return <AuditProcessDiagram key={id} id={id} title={title} steps={cards} renderStep={(step) => <p>{step.body}</p>} />;
        }

        const showServiceLinks = index === 0 && services;
        return (
          <ServiceSection key={id} id={id} title={title} background={index % 2 ? tinted : "bg-white"}>
            {body && (
              <div className={showServiceLinks ? "grid items-start gap-9 lg:grid-cols-[1.35fr_0.8fr] lg:gap-16" : ""}>
                <p data-reveal className="!mb-0 max-w-4xl border-l-4 border-orange-500 pl-5 sm:pl-6">{body}</p>
                {showServiceLinks && <AuditServiceLinks services={serviceCards} />}
              </div>
            )}
            {id === services?.id && (
              <ServiceExplorer items={serviceCards} icons={serviceIcons} label={title} subheadings renderDetails={(service) => <AuditServiceDetails service={service} />} />
            )}
            {id === "management-systems" && (
              <nav aria-label="Related services" data-reveal className="mt-7">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">Related services</h3>
                <ul className="flex flex-wrap gap-3">
                  {relatedServices.map(({ title: label, to }) => (
                    <li key={to}>
                      <Link to={to} className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-900 hover:border-orange-400 hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 motion-safe:transition-colors">
                        {label}<FiArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {cards && id !== services?.id && <CoverageCards cards={cards} subheadings />}
            {faqTitle && <h3 data-reveal className="mt-10 mb-5 text-2xl font-bold text-gray-900">{faqTitle}</h3>}
            {faqs && <AuditFaqs faqs={faqs} />}
          </ServiceSection>
        );
      })}

      <AuditEnquiry title={content.enquiryTitle} service={service} />
    </article>
  );
}
