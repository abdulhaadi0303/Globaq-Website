import content from "./content.json";

export const consultancyServices = content.groups.flatMap(({ services, subgroups }) => (
  services ?? subgroups.flatMap((group) => group.services)
));

export function getConsultancyEnquiryHref(subject, options) {
  return `/ContactUs?${new URLSearchParams({ enquiry: subject, ...options })}#enquiry-form`;
}
