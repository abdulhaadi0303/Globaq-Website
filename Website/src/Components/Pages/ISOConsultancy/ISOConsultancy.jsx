/* eslint-disable react/prop-types -- Service cards receive local page content. */
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import SEO from "../../SEO";
import PageSchema from "../../PageSchema";
import ServiceHero from "../ServiceHero";
import ServiceSection from "../ServiceSection";
import useServiceReveals from "../useServiceReveals";
import { getConsultancyEnquiryHref } from "./consultancyLinks";
import content from "./content.json";

const siteUrl = "https://globaqksa.com";
const pageUrl = siteUrl + content.path;
const scrollMargin = "scroll-mt-[calc(var(--site-header-height,80px)+1rem)]";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";
const textLink = `font-semibold text-orange-800 underline-offset-4 hover:underline ${focus}`;
const photoFrame = "group relative overflow-hidden rounded-2xl border border-orange-100 bg-orange-50 shadow-lg shadow-orange-950/10";
const photoMotion = "block w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]";
const consultation = getConsultancyEnquiryHref("ISO consultancy consultation");
const quote = getConsultancyEnquiryHref("ISO consultancy quote");

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: content.title,
      description: content.metaDescription,
      url: pageUrl,
      provider: { "@type": "LocalBusiness", name: "GLOBAQ KSA", url: siteUrl },
      areaServed: { "@type": "Country", name: "Saudi Arabia" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
        { "@type": "ListItem", position: 2, name: "ISO Consultancy", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: content.faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

function ServiceCard({ service, delay }) {
  const { id, standard, title, description, link, detailPath } = service;
  const subject = [standard, title].filter(Boolean).join(" ");
  const details = detailPath ? { to: detailPath, title: "Learn More" } : link;

  return (
    <li
      id={id}
      data-reveal={delay}
      className={`${scrollMargin} group flex flex-col rounded-xl border border-gray-200 bg-white p-5 hover:border-orange-300 hover:shadow-md target:border-orange-500 target:bg-orange-50 focus-within:border-orange-300 motion-safe:transition-[translate,box-shadow,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:p-6`}
    >
      <h4 className="text-lg font-bold leading-snug text-gray-900">
        {standard && <span className="mb-2 block text-sm text-orange-800">{standard}</span>}
        {title}
      </h4>
      <p className="mt-3 text-sm leading-relaxed text-gray-700">{description}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {details && (
          <Link
            to={details.to}
            aria-label={detailPath ? `Learn More about ${subject}` : undefined}
            className={`inline-flex min-h-11 items-center gap-2 text-sm ${detailPath ? `rounded-lg bg-orange-700 px-3 font-semibold text-white hover:bg-orange-800 ${focus}` : textLink}`}
          >
            {details.title}
            <FiArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        )}
        {(detailPath || !link) && (
          <Link
            to={getConsultancyEnquiryHref(subject)}
            aria-label={`Enquire about ${subject}`}
            className={`inline-flex min-h-11 items-center gap-2 text-sm ${textLink} ${detailPath ? "rounded-lg border border-orange-200 bg-white px-3 hover:bg-orange-50" : ""}`}
          >
            Enquire
            {!detailPath && <FiArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />}
          </Link>
        )}
      </div>
    </li>
  );
}

export default function ISOConsultancy() {
  const pageRef = useServiceReveals();
  const { overview, groups, additionalStandards, implementation, methodology, industries, benefits, credentials, coverage, faqs, enquiry } = content;

  return (
    <article ref={pageRef} className="bg-white pt-[max(0px,calc(var(--site-header-height,80px)-80px))] text-base leading-relaxed text-gray-700">
      <SEO title={content.metaTitle} description={content.metaDescription} path={content.path} />
      <PageSchema id="page-schema-iso-consultancy" data={pageSchema} />

      <ServiceHero
        title={content.title}
        tagline={content.tagline}
        image={{
          src: "/consultancy.webp",
          alt: "Team reviewing engineering drawings together at a worktable",
          width: 1280,
          height: 853,
          fetchPriority: "high",
        }}
        primaryAction={{ to: consultation, label: "Request a Consultation" }}
        explore={{ href: "#iso-enquiry", label: "Get a Quote" }}
        breadcrumb={
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className={textLink}>Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">ISO Consultancy</li>
          </ol>
        }
      >
        <p className="max-w-2xl">{content.intro}</p>
      </ServiceHero>

      <ServiceSection title={overview.title}>
        <p data-reveal className="max-w-4xl border-l-4 border-orange-500 pl-5 sm:pl-6">{overview.body}</p>
      </ServiceSection>

      <ServiceSection title="Our ISO consultancy services" background="border-y border-orange-100 bg-gray-50">
        <nav aria-label="Consultancy service groups">
          <ul className="mb-10 flex flex-wrap gap-2">
            {groups.map(({ id, jumpLabel }, index) => (
              <li key={id} data-reveal={index * 55}>
                <a
                  href={`#${id}`}
                  className={`inline-flex min-h-11 items-center rounded-lg border border-orange-200 bg-white px-4 py-2 text-sm hover:border-orange-400 hover:bg-orange-50 motion-safe:transition-colors ${textLink}`}
                >
                  {jumpLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {groups.map(({ id, title, services, subgroups }) => (
          <section key={id} aria-labelledby={id} className="mt-10 first-of-type:mt-0">
            <h3 id={id} data-reveal className={`${scrollMargin} mb-4 text-2xl font-bold tracking-tight text-gray-900`}>
              {title}
            </h3>
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {(services ?? subgroups.flatMap((group) => group.services)).map((service, index) => (
                <ServiceCard key={service.id} service={service} delay={(index % 3) * 65} />
              ))}
            </ul>
          </section>
        ))}
        <aside
          id="additional-standards"
          aria-labelledby="additional-standards-title"
          data-reveal
          className={`${scrollMargin} mt-10 grid overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]`}
        >
          <div className="border-b border-orange-100 bg-linear-to-br from-orange-50 to-amber-50/40 p-5 sm:p-7 lg:border-r lg:border-b-0">
            <span aria-hidden="true" className="mb-4 block h-1 w-9 rounded-full bg-orange-500" />
            <h3 id="additional-standards-title" className="text-xl font-bold leading-snug tracking-tight text-gray-900 sm:text-2xl">
              {additionalStandards.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed">{additionalStandards.note}</p>
          </div>
          <dl className="grid content-center gap-x-6 gap-y-4 p-5 text-sm sm:grid-cols-2 sm:p-7">
            {additionalStandards.entries.map(({ standard, scope }) => (
              <div key={standard} className="border-l-2 border-orange-200 pl-3">
                <dt className="font-semibold text-orange-900">{standard}</dt>
                <dd className="mt-0.5 text-gray-700">{scope}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </ServiceSection>

      <ServiceSection title={implementation.title}>
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.25fr_0.85fr]">
          <p data-reveal className="max-w-3xl lg:col-start-1 lg:row-start-1">{implementation.body}</p>
          <figure data-reveal="100" className={`${photoFrame} lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center`}>
            <img
              src="/home-media/iso-audit-readiness-mobile.webp"
              alt="An auditor and a quality manager reviewing an evidence register and process map"
              width="900"
              height="819"
              loading="lazy"
              decoding="async"
              className={`${photoMotion} aspect-[4/3] lg:aspect-[9/10]`}
            />
          </figure>
          <div className="lg:col-start-1 lg:row-start-2">
            <h3 data-reveal className="mb-5 text-2xl font-bold text-gray-900">{methodology.title}</h3>
            <ol className="grid gap-3 sm:grid-cols-2">
              {methodology.steps.map(({ title, body }, index) => (
                <li
                  key={title}
                  data-reveal={(index % 2) * 90}
                  className="group flex gap-3 rounded-xl border border-orange-100 bg-orange-50/60 p-4 hover:border-orange-300 hover:bg-orange-50 motion-safe:transition-colors motion-safe:duration-300"
                >
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-orange-100 text-sm font-bold text-orange-900 group-hover:bg-orange-700 group-hover:text-white motion-safe:transition-colors motion-safe:duration-300">
                    {index + 1}
                  </span>
                  <div>
                    <strong className="block text-gray-900">{title}</strong>
                    <p className="mt-1 text-sm">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </ServiceSection>

      <ServiceSection title={industries.title} background="border-y border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-gray-50">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <figure data-reveal className={`${photoFrame} lg:self-center`}>
            <img
              src="/home-media/saudi-industrial-vision.webp"
              alt="Illustrative view of a Saudi industrial campus at sunrise"
              width="1200"
              height="600"
              loading="lazy"
              decoding="async"
              className={`${photoMotion} aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]`}
            />
          </figure>
          <div className="space-y-6">
            <p data-reveal>{industries.body}</p>
            {[benefits, credentials, coverage].map(({ title, body }, index) => (
              <div key={title} data-reveal={index * 70} className="border-l-2 border-orange-500 pl-4">
                <h3 className="mb-2 text-xl font-bold text-gray-900">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </ServiceSection>

      <ServiceSection title="Frequently asked questions">
        <div className="max-w-4xl space-y-3">
          {faqs.map(({ question, answer }, index) => (
            <details key={question} data-reveal={(index % 3) * 55} className="group rounded-xl border border-gray-200 bg-white hover:border-orange-200 open:border-orange-200 motion-safe:transition-colors">
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-gray-900 marker:content-none [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}
                <FiChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-orange-800 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-300" />
              </summary>
              <p className="px-5 pb-4 motion-safe:group-open:animate-[globaq-service-disclosure_250ms_ease-out_both]">{answer}</p>
            </details>
          ))}
        </div>
      </ServiceSection>

      <section id="iso-enquiry" className={`${scrollMargin} border-t border-orange-200 bg-gradient-to-br from-orange-100 via-orange-50 to-white py-14 lg:py-20`}>
        <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">{enquiry.title}</h2>
          <p>{enquiry.body}</p>
          <div className="my-5 flex flex-wrap items-center gap-3">
            <Link to={quote} className={`rounded-lg bg-orange-700 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-800 hover:shadow-md motion-safe:transition motion-safe:hover:-translate-y-0.5 ${focus}`}>
              Get a Quote
            </Link>
            <a href={`tel:${enquiry.phone.replaceAll(" ", "")}`} className={`rounded-lg border border-orange-200 bg-white px-5 py-3 text-sm ${textLink}`}>
              Speak to Our Experts
            </a>
          </div>
          <address className="flex flex-wrap gap-x-5 gap-y-2 text-sm not-italic">
            <span>{enquiry.location}</span>
            <a href={`mailto:${enquiry.email}`} className={textLink}>{enquiry.email}</a>
            <a href={`tel:${enquiry.phone.replaceAll(" ", "")}`} className={textLink}>{enquiry.phone}</a>
          </address>
        </div>
      </section>
    </article>
  );
}
