import laboratory from "./landing-content.json";
import details from "./detail-content.json";

const trainingOverview = details.find(({ serviceId }) => serviceId === "training");
export const laboratoryTrainingPath = trainingOverview.path;
const catalogue = trainingOverview.sections.find(({ id }) => id === "courses").courses;
const publishedCourses = new Map(details.filter(({ courseDetails }) => courseDetails)
  .map(({ serviceId, path }) => [serviceId, path]));

export const laboratoryCourses = catalogue.map((course) => ({
  ...course,
  path: publishedCourses.get(course.id) ?? course.legacyPath,
  published: publishedCourses.has(course.id),
}));

export const laboratoryEnquirySubjects = [...laboratory.services.items, ...laboratoryCourses];

export function getLaboratoryCoursePath(id) {
  return laboratoryCourses.find((course) => course.id === id)?.path;
}
