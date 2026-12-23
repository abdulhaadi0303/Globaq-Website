import { landing as auditAssistance, services as auditServices } from "./Pages/Audit Assistance/content.json";
import isoConsultancy from "./Pages/ISOConsultancy/content.json";

import laboratory from "./Pages/Laboratory Quality Management System Services/landing-content.json";
import { laboratoryCourses } from "./Pages/Laboratory Quality Management System Services/laboratoryTraining";

const laboratoryRoutes = Object.fromEntries(laboratory.services.items.map(({ id, to }) => [id, to]));

const dropdownData = [

  // 1 - Management System Audits
  {
    title: "Management System Audits",
    route: "services/management-system-audits-saudi-arabia/",
    activeRoutes: ["services/ms-audits"],
    items: [
      {
        label: "Vendor Assessment",
        route: "services/management-system-audits-saudi-arabia/vendor-assessment/",
      },
      {
        label: "Project Quality Assessments",
        route: "services/management-system-audits-saudi-arabia/project-quality-assessments/",
        inlineSubmenu: true,
        subItems: [
          { label: "Schedule Q - Quality Assessment", route: "services/management-system-audits-saudi-arabia/project-quality-assessments/#saudi-aramco-schedule-q-quality-assessment" },
        ],
      },
      {
        label: "Project Safety Assessment",
        route: "services/management-system-audits-saudi-arabia/project-safety-assessment/",
        inlineSubmenu: true,
        subItems: [
          { label: "Schedule D - Safety Assessment", route: "services/management-system-audits-saudi-arabia/project-safety-assessment/#saudi-aramco-schedule-d-safety-assessment-and-cssp-review" },
        ],
      },
    ],
  },
  // 2 - Trainings
  {
    title: "Trainings",
    route: "services/trainings/",
    activeRoutes: ["Trainings"],
    items: [
      {
        label: "ISO Training Courses",
        route: "services/trainings/iso-training-courses/",
        inlineSubmenu: true,
        subItems: [
          { label: "ISO Lead Auditor Training", route: "services/trainings/iso-lead-auditor-training/" },
          { label: "ISO Internal Auditor Training", route: "services/trainings/iso-internal-auditor-training/" },
          { label: "ISO Awareness and Foundation Training", route: "services/trainings/iso-awareness-training/" },
          { label: "ISO Implementation Training", route: "services/trainings/iso-implementation-training/" },
        ],
      },
      {
        label: "Other Trainings",
        inlineSubmenu: true,
        subItems: [
          { label: "Six Sigma & Lean Six Sigma Training", route: "services/trainings/six-sigma-training/" },
          { label: "ESG & Sustainability Training", route: "services/trainings/sustainability-training/" },
          { label: "Risk Assessment & HIRAC Training", route: "services/trainings/risk-assessment-training/" },
          { label: "Root Cause Analysis Training", route: "services/trainings/#root-cause-analysis-training" },
          { label: "HACCP Awareness Training", route: "services/trainings/haccp-training/" },
          { label: "Saudi Aramco Awareness Training", route: "services/trainings/saudi-aramco-awareness-training/" },
          { label: "Management System Implementation Training", route: "services/trainings/implementation-training/" },
        ],
      },
    ],
  },
  // 3- ISO Consultancy
  {
    title: "ISO Consultancy",
    route: isoConsultancy.path,
    grouped: true,
    items: isoConsultancy.groups.flatMap((group) => group.subgroups ?? [group]).map(({ title, services }) => ({
      label: title,
      subItems: services.map(({ id, title: serviceTitle, standard, detailPath, link }) => ({
        label: serviceTitle,
        standard,
        route: detailPath ?? link?.to ?? `${isoConsultancy.path}#${id}`,
        sectionOrigin: !detailPath && link ? isoConsultancy.path : undefined,
      })),
    })),
  },

  // 4 - Lab Quality Management System Services
  {
    title: "Laboratory Accreditation Support Services",
    route: laboratory.path,
    activeRoutes: [laboratory.legacyPath, "LaboratoryQualityManagementSystemServices"],
    items: [
      { label: "ISO/IEC 17025 Laboratory Accreditation Consultancy", route: laboratoryRoutes.consultancy },
      {
        label: "Laboratory Training Programmes",
        route: laboratoryRoutes.training,
        inlineSubmenu: true,
        subItems: laboratoryCourses.filter(({ path }) => path).map(({ title, legacyLabel, path, published }) => ({
          label: published ? title : legacyLabel,
          route: path,
        })),
      },
      { label: "ISO/IEC 17025 Implementation Support", route: laboratoryRoutes.implementation },
      { label: "Laboratory Internal Audit Support", route: laboratoryRoutes.audit },
      { label: "Laboratory Accreditation Process Support", route: laboratoryRoutes.accreditation },
    ],
  },
  // 5- Audit Assistance
  {
    title: "Audit Assistance",
    route: auditAssistance.path,
    activeRoutes: ["AuditAssistance"],
    items: Object.values(auditServices).map(({ title, link }) => ({
      label: title,
      route: link.to,
    })),
  },
];

export default dropdownData;
