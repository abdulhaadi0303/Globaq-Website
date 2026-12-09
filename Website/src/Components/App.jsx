import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Navigate, Routes, Route, Outlet } from "react-router-dom";

import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import AboutUs from "./AboutUs.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
import ContactUs from "./ContactUs.jsx";
import ThanksPage from "./Thanks.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import Partner from "./Partner.jsx";
import ServicesPage from "./ServicesPage.jsx";
import Schema from "./Schema";
import { BLOG_PATH } from "./Blog/blog";

import "./styles/App.css";

// Management System Audits
import ManagementSystemAudits from "./Pages/ManagementSystemAudits.jsx";

import ProjectQualityAssesment from "./Pages/Management System Audits/ProjectQualityAssesment.jsx";
import ProjectSafetyAssesment from "./Pages/Management System Audits/ProjectSafetyAssesment.jsx";
import VendorAssessment from "./Pages/Management System Audits/VendorAssessment.jsx";


// Trainings
import TrainingsHub from "./Pages/Training/Trainings.jsx";
import ISOTrainingCourses from "./Pages/Training/ISO/ISOTrainingCourses.jsx";
import ISOLeadAuditorTraining from "./Pages/Training/ISO/ISOLeadAuditorTraining.jsx";
import InternalAuditTraining from "./Pages/Training/ISO/InternalAuditTraining.jsx";
import ISOAwarenessTraining from "./Pages/Training/ISO/ISOAwarenessTraining.jsx";
import ISOImplementationTraining from "./Pages/Training/ISO/ISOImplementationTraining.jsx";
import OtherTrainings from "./Pages/Training/Other/OtherTrainings.jsx";
import SixSigmaTraining from "./Pages/Training/Other/SixSigmaTraining.jsx";
import SustainabilityTraining from "./Pages/Training/Other/SustainabilityTraining.jsx";
import RiskAssessmentTraining from "./Pages/Training/Other/RiskAssessmentTraining.jsx";
import HACCPTraining from "./Pages/Training/Other/HACCPTraining.jsx";
import SaudiAramcoAwarenessTraining from "./Pages/Training/Other/SaudiAramcoAwarenessTraining.jsx";
import ImplementationTraining from "./Pages/Training/Other/ImplementationTraining.jsx";

// ISO Consultancy
import ISOConsultancy from "./Pages/ISOConsultancy/ISOConsultancy.jsx";
import ISOConsultancyDetail from "./Pages/ISOConsultancy/ISOConsultancyDetail.jsx";
import isoConsultancy from "./Pages/ISOConsultancy/content.json";
import { consultancyServices } from "./Pages/ISOConsultancy/consultancyLinks";

// Laboratory Services
import Consultancy from "./Pages/Laboratory Quality Management System Services/Consultancy.jsx";
import Training from "./Pages/Laboratory Quality Management System Services/Training.jsx";
import ImplementationSupport from "./Pages/Laboratory Quality Management System Services/ImplementationSupport.jsx";
import PartyInternalAudit from "./Pages/Laboratory Quality Management System Services/3rdPartyInternalAudit.jsx";
import SupportforInternalAudit from "./Pages/Laboratory Quality Management System Services/SupportforInternalAudit.jsx";
import SupportforAccreditationProcess from "./Pages/Laboratory Quality Management System Services/SupportforAccreditationProcess.jsx";

// Audit Assistance
import AuditAssistance from "./Pages/Audit Assistance/AuditAssistance";
import ISOThirdPartyAudits from "./Pages/Audit Assistance/ISOThirdPartyAudits";
import ISOInternalAudits from "./Pages/Audit Assistance/ISOInternalAudits";
import PreQualificationAudit from "./Pages/Audit Assistance/PreQualificationAudit";
import { landing as auditAssistance, internal as internalAudit, thirdParty as thirdPartyAudit, preQualification } from "./Pages/Audit Assistance/content.json";

const BlogIndex = lazy(() => import("./Blog/BlogIndex"));
const BlogArticle = lazy(() => import("./Blog/BlogArticle"));
const consultancyDetailPages = consultancyServices.filter(({ detailPath }) => detailPath);

function Layout() {
  const layoutRef = useRef(null);
  const headerRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const layout = layoutRef.current;
    const updateHeaderHeight = () => layout.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="layout-container" ref={layoutRef}>
      <Schema />

      <div className="fixed-header" ref={headerRef}>
        <Header />
      </div>

      <main className="scrollable-content">
        <Outlet />
      </main>

      <div className="footer">
        <Footer />
      </div>

      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Main Pages */}
          <Route index element={<Home />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/Partner" element={<Partner />} />
          <Route path="/ThanksPage" element={<ThanksPage />} />
          <Route path={BLOG_PATH} element={<Suspense fallback={null}><BlogIndex /></Suspense>} />
          <Route path={`${BLOG_PATH}:slug/`} element={<Suspense fallback={null}><BlogArticle /></Suspense>} />

          {/* Existing 12 Homepage Service Pages */}
          <Route
            path="/services/ms-audits"
            element={<ServicesPage />}
          />
          <Route
            path="/services/laboratory-management-services"
            element={<ServicesPage />}
          />
          <Route
            path="/services/ccc-consultancy"
            element={<ServicesPage />}
          />
          <Route
            path="/services/ai-solutions"
            element={<ServicesPage />}
          />
          <Route
            path="/services/erp-solutions"
            element={<ServicesPage />}
          />
          <Route
            path="/services/it-solutions"
            element={<ServicesPage />}
          />
          <Route
            path="/services/sustainability-esg"
            element={<ServicesPage />}
          />
          <Route
            path="/services/circular-economy"
            element={<ServicesPage />}
          />
          <Route
            path="/services/csr-solutions"
            element={<ServicesPage />}
          />



          {/* New Main Page Linked from the Header Menu */}
          <Route
            path="/services/management-system-audits-saudi-arabia/"
            element={<ManagementSystemAudits />}
          />

          {/* Existing Audit Subpages */}
          <Route
            path="/services/management-system-audits-saudi-arabia/vendor-assessment/"
            element={<VendorAssessment />}
          />
          <Route
            path="/services/management-system-audits-saudi-arabia/project-quality-assessments/"
            element={<ProjectQualityAssesment />}
          />

          <Route
            path="/services/management-system-audits-saudi-arabia/project-safety-assessment/"
            element={<ProjectSafetyAssesment />}
          />

          {/* Training Pages */}
          <Route path="/services/trainings/" element={<TrainingsHub />} />
          <Route path="/trainings/" element={<Navigate to="/services/trainings/" replace />} />
          <Route path="/services/trainings/iso-training-courses/" element={<ISOTrainingCourses />} />
          <Route path="/services/trainings/iso-lead-auditor-training/" element={<ISOLeadAuditorTraining />} />
          <Route path="/services/trainings/iso-internal-auditor-training/" element={<InternalAuditTraining />} />
          <Route path="/services/trainings/iso-awareness-training/" element={<ISOAwarenessTraining />} />
          <Route path="/services/trainings/iso-implementation-training/" element={<ISOImplementationTraining />} />
          <Route path="/Trainings/ISOTrainings/ISOAwarenessTraining" element={<Navigate to="/services/trainings/iso-awareness-training/" replace />} />
          <Route path="/Trainings/ISOTrainings/InternalAuditTraining" element={<Navigate to="/services/trainings/iso-internal-auditor-training/" replace />} />
          <Route path="/services/trainings/six-sigma-training/" element={<SixSigmaTraining />} />
          <Route path="/services/trainings/sustainability-training/" element={<SustainabilityTraining />} />
          <Route path="/services/trainings/risk-assessment-training/" element={<RiskAssessmentTraining />} />
          <Route path="/services/trainings/haccp-training/" element={<HACCPTraining />} />
          <Route path="/services/trainings/saudi-aramco-awareness-training/" element={<SaudiAramcoAwarenessTraining />} />
          <Route path="/services/trainings/implementation-training/" element={<ImplementationTraining />} />
          <Route path="/Trainings/ISOTrainings/ISOImplementationTraining" element={<Navigate to="/services/trainings/iso-implementation-training/" replace />} />
          <Route
            path="Trainings/OtherTrainings"
            element={<OtherTrainings />}
          />

          {/* ISO Consultancy */}
          <Route path={isoConsultancy.path} element={<ISOConsultancy />} />
          {consultancyDetailPages.map((service) => (
            <Route
              key={service.id}
              path={service.detailPath}
              element={<ISOConsultancyDetail key={service.id} service={service} />}
            />
          ))}
          <Route path="/ISOConsultancy" element={<Navigate to={isoConsultancy.path} replace />} />

          {/* Audit Assistance */}
          <Route path={auditAssistance.path} element={<AuditAssistance />} />
          <Route path={internalAudit.path} element={<ISOInternalAudits />} />
          <Route path={thirdPartyAudit.path} element={<ISOThirdPartyAudits />} />
          <Route path={preQualification.path} element={<PreQualificationAudit />} />
          <Route
            path="AuditAssistance/ISOThirdPartyAudits"
            element={<Navigate to={thirdPartyAudit.path} replace />}
          />
          <Route
            path="AuditAssistance/ISOInternalAudits"
            element={<Navigate to={internalAudit.path} replace />}
          />

          {/* Laboratory Services */}
          <Route
            path="LaboratoryQualityManagementSystemServices/Consultancy"
            element={<Consultancy />}
          />
          <Route
            path="LaboratoryQualityManagementSystemServices/Training"
            element={<Training />}
          />
          <Route
            path="LaboratoryQualityManagementSystemServices/ImplementationSupport"
            element={<ImplementationSupport />}
          />
          <Route
            path="LaboratoryQualityManagementSystemServices/3rdPartyInternalAudit"
            element={<PartyInternalAudit />}
          />
          <Route
            path="LaboratoryQualityManagementSystemServices/SupportforInternalAudit"
            element={<SupportforInternalAudit />}
          />
          <Route
            path="LaboratoryQualityManagementSystemServices/SupportforAccreditationProcess"
            element={<SupportforAccreditationProcess />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
