/* eslint-disable react/prop-types -- Sections receive content from the laboratory landing page data. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import SEO from "../../SEO";
import PageSchema from "../../PageSchema";
import ServiceHero from "../ServiceHero";
import ServiceLinkedCopy from "../ServiceLinkedCopy";
import ServiceSection from "../ServiceSection";
import useServiceReveals from "../useServiceReveals";
import { consultancyServices, getConsultancyEnquiryHref } from "../ISOConsultancy/consultancyLinks";
import LaboratoryAccordion from "./LaboratoryAccordion";
import LaboratoryEnquiryPanel from "./LaboratoryEnquiryPanel";
import content from "./landing-content.json";

const siteUrl = "https://globaqksa.com";
const { path, title, metaTitle, metaDescription, tagline, intro, heroImage, actions, overview, benefits, services, process, readiness, laboratories, topics, credentials, related, faqs, enquiry } = content;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";
const textLink = `font-semibold text-orange-800 underline-offset-4 hover:underline ${focus}`;
const primaryButton = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange-700 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-800 motion-safe:transition-colors ${focus}`;
const secondaryButton = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-800 hover:bg-orange-50 motion-safe:transition-colors ${focus}`;
const card = "rounded-xl border border-gray-200 bg-white p-5 sm:p-6";
const relatedLinks = related.links.map(({ id, label }) => ({
  label,
  to: consultancyServices.find((service) => service.id === id).detailPath,
}));
const labEnquiry = { laboratory: "17025" };
const readinessEnquiry = getConsultancyEnquiryHref("ISO/IEC 17025 laboratory accreditation readiness call", labEnquiry);
const proposalEnquiry = getConsultancyEnquiryHref("ISO/IEC 17025 laboratory accreditation proposal", labEnquiry);

function HighlightList({ items }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => {
        const separator = item.indexOf(":");
        return (
          <li key={item} className="flex gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-orange-100 text-orange-800">
              <FiCheck aria-hidden="true" />
            </span>
            <p><strong className="text-gray-900">{item.slice(0, separator + 1)}</strong>{item.slice(separator + 1)}</p>
          </li>
        );
      })}
    </ul>
  );
}

function ReadinessCheck() {
  const [answers, setAnswers] = useState({});
  const answered = Object.keys(answers).length;
  const complete = answered === readiness.questions.length;
  const gaps = Object.values(answers).filter((answer) => answer === "No").length;
  const readinessResponses = complete
    ? readiness.questions.map((question, index) => `${question} ${answers[index]}`).join("\n")
    : "";

  return (
    <div data-reveal className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:p-8">
      <p className="mb-5">{readiness.intro}</p>
      <div className="grid gap-3 lg:grid-cols-2">
        {readiness.questions.map((question, index) => (
          <div
            key={question}
            role="radiogroup"
            aria-labelledby={`readiness-question-${index}`}
            className="flex min-w-0 flex-col gap-4 rounded-xl border border-orange-200 bg-white p-4 sm:p-5"
          >
            <p id={`readiness-question-${index}`} className="font-semibold leading-snug text-gray-900">{question}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {["Yes", "No"].map((answer) => (
                <label key={answer} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 text-sm font-semibold has-checked:border-orange-400 has-checked:bg-orange-50">
                  <input
                    type="radio"
                    name={`readiness-${index}`}
                    value={answer}
                    checked={answers[index] === answer}
                    onChange={() => setAnswers((current) => ({ ...current, [index]: answer }))}
                    className="size-4 accent-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
                  />
                  {answer}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-orange-200 pt-5">
        <p role="status" className="text-sm font-semibold text-gray-800">
          {complete
            ? (gaps ? `${gaps} ${gaps === 1 ? "gap" : "gaps"} identified in your self-check.` : "You answered yes to all six questions.")
            : `${answered} of ${readiness.questions.length} questions answered`}
        </p>
        <Link to={readinessEnquiry} state={{ readinessResponses }} className={primaryButton}>
          {actions.readiness}<FiArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
}

export default function LaboratoryAccreditation() {
  const pageRef = useServiceReveals();

  return (
    <article ref={pageRef} className="bg-white pt-[max(0px,calc(var(--site-header-height,80px)-80px))] text-base leading-relaxed text-gray-700">
      <SEO title={metaTitle} description={metaDescription} path={path} />
      <PageSchema id="page-schema-laboratory-accreditation" data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service", name: title, description: metaDescription, url: siteUrl + path,
            provider: { "@type": "LocalBusiness", name: "GLOBAQ KSA", url: siteUrl },
            areaServed: { "@type": "Country", name: "Saudi Arabia" },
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
        title={title}
        tagline={tagline}
        image={{ ...heroImage, fetchPriority: "high" }}
        primaryAction={{ label: actions.readiness, to: readinessEnquiry }}
        secondaryAction={{ label: actions.proposal, to: proposalEnquiry }}
        breadcrumbPath={path}
      >
        <p>{intro}</p>
      </ServiceHero>

      <nav aria-label="On this page" className="border-b border-orange-100">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 py-4 sm:px-8">
          {[
            ["overview", "ISO/IEC 17025"],
            ["laboratory-services", "Support Services"],
            ["accreditation-process", "Accreditation Process"],
            ["readiness-check", "Readiness Check"],
            ["frequently-asked-questions", "FAQs"],
          ].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={secondaryButton}>{label}</a></li>
          ))}
        </ul>
      </nav>

      <ServiceSection id="overview" title={overview.title}>
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div data-reveal>
            <p className="mb-5">{overview.body}</p>
            <p className="mb-3 font-semibold text-gray-900">{overview.lead}</p>
            <div className="space-y-2">
              {overview.clauses.map((clause) => {
                const separator = clause.indexOf(":");
                return <LaboratoryAccordion key={clause} title={clause.slice(0, separator + 1)}><p>{clause.slice(separator + 2)}</p></LaboratoryAccordion>;
              })}
            </div>
          </div>
          <div data-reveal="90" className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5 sm:p-7">
            <h3 className="mb-5 text-xl font-bold text-gray-900">{benefits.title}</h3>
            <HighlightList items={benefits.items} />
          </div>
        </div>
      </ServiceSection>

      <ServiceSection id="laboratory-services" title={services.title} background="border-y border-orange-100 bg-linear-to-br from-gray-50 via-white to-orange-50/60">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map(({ title: name, body, label, to }, index) => (
            <li key={to} data-reveal={(index % 3) * 65} className={`${card} flex flex-col shadow-sm hover:border-orange-300 hover:shadow-md motion-safe:transition-shadow`}>
              <h3 className="border-l-2 border-orange-500 pl-3 text-lg font-bold leading-snug text-gray-900">{name}</h3>
              <p className="mt-3 flex-1">{body}</p>
              <Link to={to} aria-label={`${label} about ${name}`} className={`group mt-4 inline-flex min-h-11 items-center gap-2 self-start ${textLink}`}>
                {label}<FiArrowRight aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </ServiceSection>

      <ServiceSection id="accreditation-process" title={process.title}>
        <ol className="grid gap-3 sm:grid-cols-2">
          {process.steps.map((step, index) => {
            const separator = step.indexOf(":", step.indexOf(":") + 1);
            return (
              <li key={step} data-reveal={(index % 2) * 65} className="group flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50/60 p-4 hover:border-orange-300 hover:bg-orange-100 motion-safe:transition-colors sm:p-5">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-orange-100 text-sm font-bold text-orange-900 group-hover:bg-orange-700 group-hover:text-white motion-safe:transition-colors">{index + 1}</span>
                <div>
                  <h3 className="font-bold text-gray-900">{step.slice(0, separator + 1)}</h3>
                  <p>{step.slice(separator + 2)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </ServiceSection>

      <ServiceSection id="readiness-check" title={readiness.title} background="border-y border-orange-100 bg-gray-50">
        <ReadinessCheck />
      </ServiceSection>

      <ServiceSection id="laboratory-expertise" title={laboratories.title}>
        <p data-reveal className="max-w-4xl">{laboratories.body}</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div data-reveal className={card}>
            <h3 className="mb-4 text-xl font-bold text-gray-900">{topics.title}</h3>
            <p>{topics.body}</p>
          </div>
          <div data-reveal="90" className="rounded-2xl border border-orange-200 bg-linear-to-br from-orange-50 to-white p-5 sm:p-6">
            <h3 className="mb-4 text-xl font-bold text-gray-900">{credentials.title}</h3>
            <HighlightList items={credentials.items} />
          </div>
        </div>
        <div data-reveal className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="mb-3 text-xl font-bold text-gray-900">{related.title}</h3>
          <p className="max-w-4xl">
            <ServiceLinkedCopy text={related.body} links={relatedLinks} className={`${textLink} underline`} />
          </p>
        </div>
      </ServiceSection>

      <ServiceSection id="frequently-asked-questions" title={faqs.title} background="border-y border-gray-200 bg-gray-50">
        <div data-reveal className="max-w-4xl space-y-3">
          {faqs.items.map(({ question, answer }) => <LaboratoryAccordion key={question} title={question}><p>{answer}</p></LaboratoryAccordion>)}
        </div>
      </ServiceSection>

      <ServiceSection id="enquiry" title={enquiry.title}>
        <LaboratoryEnquiryPanel
          body={enquiry.body}
          enquiryHref={proposalEnquiry}
          actionLabel={actions.finalProposal}
          whatsappLabel={actions.whatsapp}
          whatsappMessage="Hello GLOBAQ, I would like to ask about ISO/IEC 17025 laboratory accreditation support."
        />
      </ServiceSection>
    </article>
  );
}
