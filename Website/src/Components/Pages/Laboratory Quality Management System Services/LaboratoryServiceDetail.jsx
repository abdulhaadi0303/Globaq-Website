/* eslint-disable react/prop-types -- Sections are populated from local laboratory page content. */
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import SEO from "../../SEO";
import PageSchema from "../../PageSchema";
import ServiceHero from "../ServiceHero";
import ServiceLinkedCopy from "../ServiceLinkedCopy";
import ServiceSection from "../ServiceSection";
import useServiceReveals from "../useServiceReveals";
import { getConsultancyEnquiryHref } from "../ISOConsultancy/consultancyLinks";
import LaboratoryAccordion from "./LaboratoryAccordion";
import LaboratoryEnquiryPanel from "./LaboratoryEnquiryPanel";
import laboratory from "./landing-content.json";
import { getLaboratoryCoursePath, laboratoryCourses, laboratoryEnquirySubjects } from "./laboratoryTraining";

const origin = "https://globaqksa.com";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";
const textLink = `font-semibold text-orange-800 underline-offset-4 hover:underline ${focus}`;
const button = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold motion-safe:transition-colors ${focus}`;
const primary = `${button} bg-orange-700 text-white hover:bg-orange-800`;
const secondary = `${button} border border-orange-200 bg-white text-orange-800 hover:border-orange-300 hover:bg-orange-50`;
const offerings = Object.fromEntries(laboratory.services.items.map((service) => [service.id, service]));
const provider = { "@type": "LocalBusiness", name: "GLOBAQ KSA", url: origin };

function CourseCards() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {laboratoryCourses.map(({ id, number, title, body, path, action }, index) => (
        <li key={id} data-reveal={(index % 3) * 65} className="group flex h-full flex-col rounded-2xl border border-orange-100 bg-white p-5 shadow-sm hover:border-orange-300 hover:shadow-md motion-safe:transition-[border-color,box-shadow] sm:p-6">
          <h3 className="flex items-start gap-3 text-lg font-bold leading-snug text-gray-900">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-orange-100 text-sm text-orange-800">{number}</span>{" "}
            <span className="pt-1">{title}</span>
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed">{body}</p>
          {path && (
            <Link
              to={path}
              aria-label={`${action} about ${title}`}
              className={`mt-4 inline-flex min-h-11 items-center gap-2 self-start ${textLink}`}
            >
              {action}<FiArrowRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
}

function SectionContent({ section }) {
  if (section.courses) return <CourseCards />;

  if (!section.items) {
    return <p data-reveal className="max-w-4xl rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:p-7">{section.body}</p>;
  }

  const { items, ordered, note, noteLinks } = section;
  const List = ordered ? "ol" : "ul";
  const cardStyle = ordered ? "border-orange-200 bg-orange-50/60" : "border-gray-200 bg-white";
  return (
    <>
      <List className={`grid gap-4 sm:grid-cols-2 ${section.id === "scope" ? "lg:grid-cols-3" : "max-w-5xl"}`}>
        {items.map((item, index) => {
          const colon = item.indexOf(":");
          return (
            <li key={item} data-reveal={(index % 3) * 55} className={`flex h-full items-start gap-3 rounded-xl border p-5 shadow-sm hover:border-orange-300 hover:shadow-md motion-safe:transition-[border-color,box-shadow] ${cardStyle}`}>
              {!ordered && (
                <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-orange-100 text-orange-800">
                  <FiCheck aria-hidden="true" className="size-4" />
                </span>
              )}
              <p>
                {colon === -1 ? <strong className="font-semibold text-gray-900">{item}</strong> : (
                  <><strong className="text-gray-900">{item.slice(0, colon + 1)}</strong>{item.slice(colon + 1)}</>
                )}
              </p>
            </li>
          );
        })}
      </List>
      {note && (
        <p data-reveal className="mt-5 max-w-4xl border-l-2 border-orange-400 pl-4 sm:pl-5">
          <ServiceLinkedCopy text={note} links={noteLinks ?? []} className={`${textLink} underline`} />
        </p>
      )}
    </>
  );
}

export default function LaboratoryServiceDetail({ page }) {
  const pageRef = useServiceReveals();
  const { serviceId, title, path, metaTitle, metaDescription, tagline, intro, heroImage, sections, related, faqs, enquiry, courseDetails } = page;
  const service = laboratoryEnquirySubjects.find(({ id }) => id === serviceId);
  const enquiryOptions = { laboratory: "17025", service: serviceId };
  const enquiryHref = getConsultancyEnquiryHref(service.title, enquiryOptions);
  const secondaryAction = page.secondaryAction ?? (page.readinessAction && {
    label: page.readinessAction,
    subject: `${service.title} readiness call`,
  });
  const relatedLinks = related?.links.map(({ id, label, to, courseId }) => ({
    label: label ?? offerings[id].title,
    to: courseId ? getLaboratoryCoursePath(courseId) : to ?? offerings[id].to,
  })).filter(({ to }) => to);

  return (
    <article ref={pageRef} className="bg-white pt-[max(0px,calc(var(--site-header-height,80px)-80px))] text-base leading-relaxed text-gray-700">
      <SEO title={metaTitle} description={metaDescription} path={path} />
      <PageSchema id={`page-schema-laboratory-${serviceId}`} data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": courseDetails ? "Course" : "Service",
            name: courseDetails ? service.title : title,
            description: metaDescription,
            url: origin + path,
            provider,
            ...(courseDetails ? courseDetails.schema : { areaServed: { "@type": "Country", name: "Saudi Arabia" } }),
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
        titleAccentClassName="whitespace-nowrap"
        tagline={tagline}
        image={{ ...heroImage, fetchPriority: "high" }}
        primaryAction={{ label: page.primaryAction, to: enquiryHref }}
        secondaryAction={secondaryAction && {
          label: secondaryAction.label,
          to: getConsultancyEnquiryHref(secondaryAction.subject, enquiryOptions),
        }}
        breadcrumbPath={path}
      >
        <p className="max-w-2xl">{intro}</p>
        {courseDetails && (
          <p className="mt-5 max-w-2xl rounded-xl border border-orange-200 border-l-4 border-l-orange-600 bg-orange-50 p-4 text-sm font-semibold leading-relaxed text-gray-900 sm:p-5">
            {courseDetails.atAGlance}
          </p>
        )}
      </ServiceHero>

      <nav aria-label="On this page" className="border-b border-orange-100">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 py-4 sm:px-8">
          {[
            ...sections.filter(({ nav }) => nav),
            { id: "frequently-asked-questions", nav: "FAQs" },
          ].map(({ id, nav }) => (
            <li key={id}><a href={`#${id}`} className={secondary}>{nav}</a></li>
          ))}
        </ul>
      </nav>

      {sections.map((section) => (
        <ServiceSection
          key={section.id}
          id={section.id}
          title={section.title}
          background={section.id === "scope" || section.courses ? "border-y border-orange-100 bg-linear-to-br from-gray-50 via-white to-orange-50/60" : undefined}
        >
          <SectionContent section={section} />
          {section.id === (page.middleActionSection ?? "approach") && <Link to={enquiryHref} className={`mt-5 ${primary}`}>{page.primaryAction}<FiArrowRight aria-hidden="true" /></Link>}
        </ServiceSection>
      ))}

      {related && (
        <ServiceSection id="related-services" title={related.title} background="border-y border-orange-100 bg-orange-50/40">
          {related.body ? (
            <p data-reveal className="max-w-4xl">
              <ServiceLinkedCopy text={related.body} links={relatedLinks} className={`${textLink} underline`} />
            </p>
          ) : (
            <ul data-reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className={`flex h-full items-center justify-between gap-3 rounded-xl border border-orange-200 bg-white p-4 hover:bg-orange-50 ${textLink}`}>
                    {label}<FiArrowRight aria-hidden="true" className="size-5 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </ServiceSection>
      )}

      <ServiceSection id="frequently-asked-questions" title={faqs.title}>
        <div data-reveal className="max-w-4xl space-y-3">
          {faqs.items.map(({ question, answer, courseLinks = [] }) => (
            <LaboratoryAccordion key={question} title={question}>
              <p>
                <ServiceLinkedCopy
                  text={answer}
                  links={courseLinks.map(({ id, label }) => ({ label, to: getLaboratoryCoursePath(id) })).filter(({ to }) => to)}
                  className={`${textLink} underline`}
                />
              </p>
            </LaboratoryAccordion>
          ))}
        </div>
      </ServiceSection>

      <ServiceSection id="enquiry" title={enquiry.title} background="border-t border-orange-100 bg-orange-50/40">
        <LaboratoryEnquiryPanel
          body={enquiry.body}
          enquiryHref={enquiryHref}
          actionLabel={enquiry.action}
          whatsappLabel={enquiry.whatsapp}
          whatsappMessage={`Hello GLOBAQ, I would like to ask about ${service.title}.`}
        />
        <Link to={laboratory.path} className={`mt-6 inline-flex min-h-11 items-center gap-2 ${textLink}`}>
          <FiArrowLeft aria-hidden="true" className="size-4 shrink-0" />{enquiry.backLabel}
        </Link>
      </ServiceSection>
    </article>
  );
}
