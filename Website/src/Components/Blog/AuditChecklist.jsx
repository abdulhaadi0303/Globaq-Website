/* eslint-disable react/prop-types -- The article route supplies the post metadata. */
import { Link } from "react-router-dom";
import { FiCheckCircle, FiChevronDown } from "react-icons/fi";
import ArticleLayout from "./ArticleLayout";
import { AUDIT_SERVICES } from "./blog";

const sections = [
  ["quick-summary", "Quick summary"],
  ["checklist", "The 16-area checklist"],
  ["documents", "Documents and records"],
  ["preparation", "How to prepare"],
  ["example", "Calibration example"],
  ["readiness", "Assessing audit readiness"],
  ["saudi-arabia", "Audits in Saudi Arabia"],
  ["faq", "Frequently asked questions"],
  ["audit-services", "Related audit services"],
];

const inquiry = {
  heading: "Planning an audit?",
  description: "Talk through your audit scope and evidence with GLOBAQ.",
  label: "Discuss your audit",
  to: "/ContactUs",
};

const checklist = [
  ["Organizational context and scope", "Confirm the scope, relevant internal and external issues, and requirements of interested parties are current.", "Scope statement, process maps, context analysis"],
  ["Leadership and commitment", "Check that leaders assign responsibilities, communicate policies, and actively support the management system.", "Approved policies, organizational charts, management meeting records"],
  ["Risks and opportunities", "Verify that teams identify, evaluate, and address relevant risks and opportunities.", "Risk registers, assessments, mitigation plans"],
  ["Legal and contractual requirements", "Confirm that teams identify and address applicable regulatory, statutory, and contractual obligations.", "Compliance registers, permits, licences, compliance evaluation records"],
  ["Objectives and planning", "Check that teams set and monitor management system objectives and support them with action plans.", "Objectives register, KPIs, performance targets, action plans"],
  ["Resources and infrastructure", "Confirm the availability of suitable personnel, equipment, facilities, and other resources.", "Maintenance records, equipment registers, resource plans"],
  ["Employee competence and awareness", "Verify that employees can perform their assigned work and understand the relevant requirements.", "Training records, competency assessments, qualifications"],
  ["Document control", "Check that teams can access current, approved documents and are protected from using obsolete versions unintentionally.", "Document registers, revision histories, approved procedures"],
  ["Operational controls", "Sample work across relevant activities to verify teams apply established controls consistently.", "Completed work records, inspection records, operational logs"],
  ["External provider controls", "Check that outsourced activities and external providers are subject to the applicable controls.", "Approved supplier records, evaluation results, monitoring records"],
  ["Emergency preparedness", "Confirm that teams establish, communicate, and test applicable emergency arrangements where required.", "Emergency plans, drill records, response evaluations"],
  ["Performance evaluation", "Verify that teams monitor, measure, and evaluate management system performance.", "KPI reports, monitoring results, performance analysis"],
  ["Internal audits", "Check that teams conduct required audits at planned intervals and address the findings.", "Audit programme, audit reports, follow-up records"],
  ["Management review", "Confirm that management reviews system performance, suitability, effectiveness, and improvement needs.", "Management review minutes, decisions, assigned actions"],
  ["Nonconformities and corrective actions", "Confirm that teams address issues and evaluate the effectiveness of corrective actions where required.", "Nonconformity records, corrective action plans, verification records"],
  ["Continual improvement", "Check that teams identify improvement opportunities and carry out relevant actions.", "Improvement registers, trend analyses, completed improvement actions"],
];

const evidenceRegister = [
  ["Risk assessment review", "QHSE Manager", "Risk Register RR-01", "Ready"],
  ["Equipment calibration", "Quality Supervisor", "Calibration Register CR-02", "Action required"],
  ["Employee competency", "HR Manager", "Training Matrix TM-01", "Ready"],
  ["Management review", "Management Representative", "Review Minutes MR-03", "Verification pending"],
];

const calibrationExample = [
  ["Applicable requirement", "Use measuring equipment that is suitable for the work and subject to the applicable controls."],
  ["Established control", "Approved calibration procedure"],
  ["Supporting documentation", "Equipment register and calibration records"],
  ["Implementation evidence", "Inspection records identifying the equipment used"],
  ["Readiness gap", "Equipment used after its calibration expired"],
  ["Required preparation action", "Control the affected equipment, investigate the issue, and assess the validity of previous measurements."],
];

const readiness = [
  ["Ready", "The review is complete and the available evidence supports implementation.", "Maintain current controls and records."],
  ["Verification pending", "A control or document exists and its implementation still needs verification.", "Complete the required verification."],
  ["Action required", "The review found missing evidence, ineffective controls, or potential nonconformities.", "Investigate and address the issue according to its significance."],
  ["Not applicable", "The item falls outside the agreed audit criteria.", "Document the reason it does not apply."],
];

const auditServices = [
  ["Management System Audits", AUDIT_SERVICES, "Evaluate how effectively your management system and operational controls are working."],
  ["Vendor Assessment", `${AUDIT_SERVICES}vendor-assessment/`, "Review supplier quality systems, technical capability, and procurement compliance."],
  ["Project Quality Assessments", `${AUDIT_SERVICES}project-quality-assessments/`, "Assess project quality controls and contract requirements, including Saudi Aramco Schedule Q where applicable."],
  ["Project Safety Assessments", `${AUDIT_SERVICES}project-safety-assessment/`, "Review project safety practices, operational risk controls, and applicable Schedule D requirements."],
];

const faqs = [
  ["How far in advance should you prepare for a management system audit?", "For established management systems, start focused preparation several weeks before the audit. Newly implemented systems may need several months to generate operational evidence, complete internal audits, and close gaps. The timing depends on system maturity, organizational complexity, and audit scope."],
  ["Is a management system audit checklist mandatory under ISO standards?", "ISO management system standards generally leave the checklist format to the organization. Build yours around the applicable standards, internal procedures, and operational requirements. ISO 19011 provides audit guidance, and auditors should be free to examine any relevant process or evidence within scope."],
  ["How many months of records should be available before an independent audit?", "The record period depends on the audit and its criteria. For an initial ISO certification assessment, confirm the evidence period with your certification body and make sure the records demonstrate consistent implementation of relevant controls."],
  ["Can an external consultant conduct internal audits before an independent assessment?", "Yes. Organizations can outsource internal audits to competent professionals when they maintain objectivity and impartiality. Management remains responsible for maintaining the audit programme and addressing issues."],
  ["Can a management system audit be conducted remotely?", "Yes, where appropriate. An audit can combine remote and on-site activities. Prepare secure document access, reliable communication tools, and relevant personnel. Some operational controls may still require physical verification."],
  ["Can one audit checklist cover ISO 9001, ISO 14001, and ISO 45001?", "Yes. An integrated checklist can cover shared requirements across quality, environmental, and occupational health and safety systems. Include applicable standard-specific requirements, such as customer controls, environmental aspects, occupational hazards, and worker participation."],
  ["Is a quality manual required for a management system audit?", "Maintain the documented information that your applicable standards and day-to-day operations require. Check whether industry standards, contracts, or internal procedures specify a standalone quality manual."],
];

function ArticleTable({ caption, columns, rows }) {
  return (
    <table className="article-table" role="table">
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">{columns.map((column) => <th key={column} scope="col" role="columnheader">{column}</th>)}</tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(([heading, ...cells]) => (
          <tr key={heading} role="row">
            <th scope="row" role="rowheader">{heading}</th>
            {cells.map((cell, index) => (
              <td key={columns[index + 1]} role="cell">
                <span className="article-table-label" aria-hidden="true">{columns[index + 1]}</span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AuditCallout({ headingId, heading, description, action }) {
  return (
    <div className="blog-contact-band" data-blog-reveal>
      <div>
        <h2 id={headingId}>{heading}</h2>
        <p>{description}</p>
      </div>
      <Link className="blog-button blog-button-primary" to={action.to}>{action.label}</Link>
    </div>
  );
}

export default function AuditChecklist({ post }) {
  return (
    <ArticleLayout post={post} sections={sections} inquiry={inquiry}>
      <section id="quick-summary" className="article-summary" aria-labelledby="summary-title" data-blog-reveal>
        <h2 id="summary-title"><FiCheckCircle aria-hidden="true" /> Quick summary</h2>
        <ul>
          <li><strong>Review 16 areas</strong> across leadership, risk, compliance, controls, competence, evaluation, and improvement.</li>
          <li><strong>Confirm the audit criteria</strong> including scope, standards and editions, and applicable regulatory and contractual requirements.</li>
          <li><strong>Verify implementation</strong> with operational evidence such as inspection records, training records, calibration certificates, and performance reports.</li>
          <li><strong>Assign owners and organize the evidence.</strong> Check employee awareness, access to records and facilities, and outstanding corrective actions.</li>
          <li><strong>Prioritize gaps by their impact</strong> on compliance, safety, quality, and management system effectiveness.</li>
        </ul>
        <a className="blog-text-link" href="#checklist">Jump to the checklist</a>
      </section>

      <section id="checklist">
        <h2>What should a management system audit checklist include?</h2>
        <p>Assess these 16 areas against your management system standards, internal procedures, and applicable regulatory or contractual requirements.</p>
        <ArticleTable caption="Management system audit checklist" columns={["Audit area", "What to verify", "Examples of evidence"]} rows={checklist} />
        <p>Use the audit criteria to determine which areas apply. Environmental controls and emergency arrangements, for example, depend on the system and activities in scope.</p>
        <p>Standards such as ISO 9001, ISO 14001, and ISO 45001 set requirements for their respective management systems. Audit teams can find guidance in <a href="https://www.iso.org/standard/19011">ISO 19011</a>.</p>
      </section>

      <aside className="article-contact article-service-callout" aria-labelledby="audit-scope-callout">
        <AuditCallout
          headingId="audit-scope-callout"
          heading="Ready for an independent audit?"
          description="See how GLOBAQ assesses your management system, from agreeing on the audit scope to reporting findings."
          action={{ label: "Explore management system audits", to: AUDIT_SERVICES }}
        />
      </aside>

      <section id="documents">
        <h2>Documents and records to prepare before an audit</h2>
        <p>Make relevant documented information available before the audit. The exact records depend on the applicable standards, your operations, and the agreed scope.</p>
        <ul>
          <li>Management system scope, policies, and objectives</li>
          <li>Organizational structure and assigned responsibilities</li>
          <li>Approved procedures, process maps, and work instructions</li>
          <li>Risk assessments and applicable compliance obligations</li>
          <li>Training, competency, and qualification records</li>
          <li>Equipment maintenance and calibration records, where applicable</li>
          <li>Operational, inspection, and monitoring records</li>
          <li>Performance indicators and evaluation reports</li>
          <li>Internal audit programmes and completed reports</li>
          <li>Management review minutes and resulting actions</li>
          <li>Previous audit findings and corrective action records</li>
        </ul>
        <p>Documents describe how a process should operate. Records show what happened. For example, pair an approved inspection procedure with completed inspection records and verify that teams follow the procedure.</p>
      </section>

      <section id="preparation">
        <h2>How to prepare for an independent management system audit</h2>
        <ol className="article-steps">
          <li>
            <h3>Confirm the audit scope and criteria</h3>
            <p>Confirm which systems, departments, locations, processes, and activities the assessment will cover. Agree on the objectives and boundaries, standard editions, internal procedures, regulatory obligations, and contractual requirements. If you are transitioning to a revised ISO standard, confirm which edition the auditor will use.</p>
          </li>
          <li>
            <h3>Assign responsibilities and organize evidence</h3>
            <p>Assign an owner to each applicable area. Ask process owners to review documentation, verify implementation, and identify open issues. Keep a central register so authorized personnel can find records quickly, and give unresolved items target completion dates.</p>
            <ArticleTable caption="Example audit evidence register" columns={["Checklist item", "Responsible person", "Evidence reference", "Status"]} rows={evidenceRegister} />
          </li>
          <li>
            <h3>Verify that teams apply the controls</h3>
            <p>Sample records and observe work. Check that employees use current instructions, complete required inspections and approvals, and maintain equipment suitable for the work. Review record accuracy and traceability alongside risk and compliance controls. Independent auditors may select different records, interview different employees, or examine other processes within scope.</p>
          </li>
          <li>
            <h3>Review internal audits and outstanding corrective actions</h3>
            <p>Check that teams have completed planned internal audits and management reviews. Review previous findings and the evidence that corrective actions worked. Investigate why records are missing and preserve the integrity of existing records. Document, assign, and communicate outstanding issues to management.</p>
          </li>
          <li>
            <h3>Prepare employees and coordinate the audit</h3>
            <p>Make sure relevant employees can explain their work, locate records, and demonstrate the controls they use. Confirm the schedule, personnel availability, site access, document permissions, and confidentiality or safety arrangements with the audit team.</p>
          </li>
        </ol>
      </section>

      <aside className="article-contact article-service-callout" aria-labelledby="audit-training-callout">
        <AuditCallout
          headingId="audit-training-callout"
          heading="Train your internal audit team"
          description="Build the skills to plan an ISO audit, collect evidence, and report findings."
          action={{ label: "Explore internal auditor training", to: "/services/trainings/iso-internal-auditor-training/" }}
        />
      </aside>

      <section id="example">
        <h2>Checklist example for equipment calibration</h2>
        <p>Consider an EPC contractor with an approved calibration procedure and an equipment register. A review of inspection records shows that someone used measuring equipment after its calibration expired.</p>
        <ArticleTable caption="Calibration readiness example" columns={["Verification area", "Evidence or finding"]} rows={calibrationExample} />
        <p>Link each requirement to actual operational records. In this example, the inspection records reveal that the approved procedure was not consistently followed.</p>
      </section>

      <section id="readiness">
        <h2>How to determine whether your organization is audit-ready</h2>
        <p>Use these classifications to track readiness for each applicable area.</p>
        <ArticleTable caption="Audit readiness classifications" columns={["Status", "Meaning", "Required action"]} rows={readiness} />
        <p>Prioritize open issues by their potential impact on regulatory compliance, safety, product or service quality, and system effectiveness. A single control failure can matter more than several minor documentation gaps. Use these classifications for internal preparation. The audit team evaluates conformity against the agreed criteria.</p>
      </section>

      <section id="saudi-arabia">
        <h2>Preparing for management system audits in Saudi Arabia</h2>
        <p>Tailor the checklist to your organization's activities, applicable Saudi regulations, industry obligations, and client requirements. For industrial organizations and EPC contractors, the evidence may include operating permits, workforce competency records, environmental compliance documentation, health and safety controls, and contractual quality records.</p>
        <p>Include project-specific quality and safety requirements where they form part of the audit criteria. Use a dedicated project quality or safety assessment when the scope calls for one.</p>
      </section>

      <section id="faq">
        <h2>Frequently asked questions</h2>
        <div className="article-faq">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<FiChevronDown aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="audit-services" className="article-contact" aria-labelledby="article-services-title">
        <h2 id="article-services-title">Related audit services</h2>
        <ul className="article-service-links">
          {auditServices.map(([label, path, description]) => (
            <li key={path} data-blog-reveal>
              <Link to={path}>
                <h3>{label}</h3>
                <p>{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="article-contact" aria-labelledby="article-contact-title">
        <AuditCallout
          headingId="article-contact-title"
          heading="Need an independent audit in Saudi Arabia?"
          description="Tell us which sites, processes, and standards your audit needs to cover. The GLOBAQ team can help you define the assessment and plan the schedule."
          action={inquiry}
        />
      </section>
    </ArticleLayout>
  );
}
