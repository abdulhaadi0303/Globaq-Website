/**
 * Single source of truth for every indexable route on the site.
 * Used by both the prerender script and the sitemap generator so they
 * never drift apart. Paths match your CURRENT App.jsx exactly — no
 * slug changes here (that's a separate Week 2 task).
 *
 * Titles and descriptions live in each page component's <SEO> tag,
 * not here — this file only tracks which routes exist and how they
 * should appear in the sitemap.
 */
const blogPosts = require('../src/Components/Blog/posts.json');
const { landing: auditAssistance, internal: internalAudit, thirdParty: thirdPartyAudit, preQualification } = require('../src/Components/Pages/Audit Assistance/content.json');
const isoConsultancy = require('../src/Components/Pages/ISOConsultancy/content.json');
const consultancyDetailRoutes = isoConsultancy.groups
  .flatMap(({ services, subgroups }) => services ?? subgroups.flatMap((group) => group.services))
  .filter(({ detailPath }) => detailPath)
  .map(({ detailPath }) => ({ path: detailPath, priority: 0.8 }));

module.exports = [
  { path: '/', priority: 1.0 },
  { path: '/AboutUs', priority: 0.8 },
  { path: '/ContactUs', priority: 0.8 },
  { path: '/Partner', priority: 0.6 },
  { path: '/blog/', priority: 0.8 },
  ...blogPosts.map(({ slug }) => ({ path: `/blog/${slug}/`, priority: 0.7 })),


  { path: '/services/management-system-audits-saudi-arabia/',priority: 0.9,},
  


  { path: '/services/ms-audits', priority: 0.9 },
  { path: '/services/trainings/', priority: 0.9 },
  { path: auditAssistance.path, priority: 0.9 },
  { path: '/services/laboratory-management-services', priority: 0.9 },
  { path: isoConsultancy.path, priority: 0.9 },
  ...consultancyDetailRoutes,
  { path: '/services/ccc-consultancy', priority: 0.7 },
  { path: '/services/ai-solutions', priority: 0.7 },
  { path: '/services/erp-solutions', priority: 0.7 },
  { path: '/services/it-solutions', priority: 0.7 },
  { path: '/services/sustainability-esg', priority: 0.7 },
  { path: '/services/circular-economy', priority: 0.7 },
  { path: '/services/csr-solutions', priority: 0.7 },
  
  {path: '/services/management-system-audits-saudi-arabia/vendor-assessment/',priority: 0.8,},
  {path: '/services/management-system-audits-saudi-arabia/project-quality-assessments/',priority: 0.8,},
  { path: '/services/management-system-audits-saudi-arabia/project-safety-assessment/',priority: 0.8,},

  { path: '/services/trainings/iso-training-courses/', priority: 0.8 },
  { path: '/services/trainings/iso-lead-auditor-training/', priority: 0.7 },
  { path: '/services/trainings/iso-internal-auditor-training/', priority: 0.7 },
  { path: '/services/trainings/iso-awareness-training/', priority: 0.7 },
  { path: '/services/trainings/iso-implementation-training/', priority: 0.7 },
  { path: '/services/trainings/six-sigma-training/', priority: 0.7 },
  { path: '/services/trainings/sustainability-training/', priority: 0.7 },
  { path: '/services/trainings/risk-assessment-training/', priority: 0.7 },
  { path: '/services/trainings/haccp-training/', priority: 0.7 },
  { path: '/services/trainings/saudi-aramco-awareness-training/', priority: 0.7 },
  { path: '/services/trainings/implementation-training/', priority: 0.7 },
  { path: '/Trainings/OtherTrainings', priority: 0.6 },

  // Keep a static entry point for links to the previous ISO Consultancy URL.
  { path: '/ISOConsultancy', noindex: true },

  { path: thirdPartyAudit.path, priority: 0.7 },
  { path: internalAudit.path, priority: 0.7 },
  { path: preQualification.path, priority: 0.7 },
  // Keep static entry points for links to the previous Audit Assistance URLs.
  { path: '/AuditAssistance/ISOThirdPartyAudits', noindex: true },
  { path: '/AuditAssistance/ISOInternalAudits', noindex: true },

  { path: '/LaboratoryQualityManagementSystemServices/Consultancy', priority: 0.7 },
  { path: '/LaboratoryQualityManagementSystemServices/Training', priority: 0.7 },
  { path: '/LaboratoryQualityManagementSystemServices/ImplementationSupport', priority: 0.7 },
  { path: '/LaboratoryQualityManagementSystemServices/3rdPartyInternalAudit', priority: 0.7 },
  { path: '/LaboratoryQualityManagementSystemServices/SupportforInternalAudit', priority: 0.7 },
  { path: '/LaboratoryQualityManagementSystemServices/SupportforAccreditationProcess', priority: 0.7 },

  // Utility/thank-you page — keep out of the sitemap and tell Google not to index it.
  { path: '/ThanksPage', priority: 0.1, noindex: true },
];
