/* eslint-disable react/prop-types -- The article route supplies the post metadata. */
import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import ArticleLayout from "./ArticleLayout";
import BlogContactBand from "./BlogContactBand";
import { AUDIT_SERVICES } from "./blog";

const sections = [
  ["quick-summary", "Quick summary"],
  ["checklist", "The 16-area checklist"],
  ["documents", "Documents and records"],
  ["preparation", "How to prepare"],
  ["example", "Calibration example"],
  ["readiness", "Assessing audit readiness"],
  ["saudi-arabia", "Audits in Saudi Arabia"],
  ["audit-services", "Related audit services"],
  ["faq", "Frequently asked questions"],
];

const inquiry = {
  heading: "Plan your management system audit",
  description: "Tell us which sites, processes, and standards your checklist covers so we can define the audit scope with you.",
  label: "Discuss audit scope",
  to: "/ContactUs",
};

const infographics = {
  overview: {
    src: "/blog-media/management-system-audit-checklist.webp",
    alt: "Management system audit checklist covering 16 essential areas for independent audit preparation",
  },
  areasOneToEight: {
    src: "/blog-media/management-system-audit-areas-1-8.webp",
    alt: "First eight management system audit areas covering leadership, risks, compliance and planning",
  },
  areasNineToSixteen: {
    src: "/blog-media/management-system-audit-areas-9-16.webp",
    alt: "Management system audit areas 9–16 covering operational controls, performance and improvement",
  },
  documents: {
    src: "/blog-media/management-system-audit-documents.webp",
    alt: "Essential documents and supporting records required for management system audit preparation",
  },
  preparation: {
    src: "/blog-media/independent-audit-preparation.webp",
    alt: "Independent management system audit preparation steps and final readiness checks",
  },
};

const infographicPaths = Object.values(infographics).map(({ src }) => src);

const checklist = [
  [
    "Organizational Context and Scope",
    "The management system scope, relevant internal and external issues, and interested-party requirements are identified and current.",
    "Scope statement, process maps, context analysis",
  ],
  [
    "Leadership and Commitment",
    "Management responsibilities are assigned, policies are communicated and leadership actively supports the system.",
    "Approved policies, organizational charts, management meeting records",
  ],
  [
    "Risks and Opportunities",
    "Relevant risks and opportunities are identified, evaluated and addressed.",
    "Risk registers, assessments, mitigation plans",
  ],
  [
    "Legal and Contractual Requirements",
    "Applicable regulatory, statutory and contractual obligations are identified and addressed.",
    "Compliance registers, permits, licences, compliance evaluation records",
  ],
  [
    "Objectives and Planning",
    "Management system objectives are established, monitored and supported by action plans.",
    "Objectives register, KPIs, performance targets, action plans",
  ],
  [
    "Resources and Infrastructure",
    "Suitable personnel, equipment, facilities and other resources are available.",
    "Maintenance records, equipment registers, resource plans",
  ],
  [
    "Employee Competence and Awareness",
    "Employees are competent to perform assigned responsibilities and understand relevant system requirements.",
    "Training records, competency assessments, qualifications",
  ],
  [
    "Document Control",
    "Relevant documents are approved, current, accessible and protected against unintended use of obsolete versions.",
    "Document registers, revision histories, approved procedures",
  ],
  [
    "Operational Controls",
    "Established processes and controls are consistently implemented across applicable activities.",
    "Completed work records, inspection records, operational logs",
  ],
  [
    "External Provider Controls",
    "Outsourced activities and external providers are controlled according to applicable requirements.",
    "Approved supplier records, evaluation results, monitoring records",
  ],
  [
    "Emergency Preparedness",
    "Applicable emergency arrangements are established, communicated and tested where required.",
    "Emergency plans, drill records, response evaluations",
  ],
  [
    "Performance Evaluation",
    "Management system performance is monitored, measured and evaluated.",
    "KPI reports, monitoring results, performance analysis",
  ],
  [
    "Internal Audits",
    "Required internal audits are conducted at planned intervals and relevant results are addressed.",
    "Audit programme, audit reports, follow-up records",
  ],
  [
    "Management Review",
    "Management evaluates system performance, suitability, effectiveness and improvement needs.",
    "Management review minutes, decisions, assigned actions",
  ],
  [
    "Nonconformities and Corrective Actions",
    "Identified issues are addressed and corrective action effectiveness is evaluated where required.",
    "Nonconformity records, corrective action plans, verification records",
  ],
  [
    "Continual Improvement",
    "Improvement opportunities are identified and relevant actions are implemented.",
    "Improvement registers, trend analysis, completed improvement actions",
  ],
];

const evidenceRegister = [
  ["Risk assessment review", "QHSE Manager", "Risk Register RR-01", "Ready"],
  ["Equipment calibration", "Quality Supervisor", "Calibration Register CR-02", "Action required"],
  ["Employee competency", "HR Manager", "Training Matrix TM-01", "Ready"],
  ["Management review", "Management Representative", "Review Minutes MR-03", "Verification pending"],
];

const calibrationExample = [
  ["Applicable requirement", "Measuring equipment must be suitable for its intended use and controlled as required."],
  ["Established control", "Approved calibration procedure"],
  ["Supporting documentation", "Equipment register and calibration records"],
  ["Implementation evidence", "Inspection records identifying the equipment used"],
  ["Readiness gap", "Equipment used outside its valid calibration period"],
  [
    "Required preparation action",
    "Control the affected equipment, investigate the issue and assess the validity of previous measurement results.",
  ],
];

const readiness = [
  [
    "Ready",
    "The applicable requirement has been reviewed and available evidence supports implementation.",
    "Maintain current controls and records.",
  ],
  [
    "Verification Pending",
    "A control or document exists, but its implementation has not been sufficiently verified.",
    "Complete the required verification.",
  ],
  [
    "Action Required",
    "Missing evidence, ineffective controls or potential nonconformities have been identified.",
    "Investigate and address the issue based on its significance.",
  ],
  [
    "Not Applicable",
    "The checklist item does not apply under the agreed audit criteria.",
    "Document the justification for non-applicability.",
  ],
];

const faqs = [
  [
    "How far in advance should you prepare for a management system audit?",
    "Organizations with established management systems should begin focused preparation several weeks before the audit. Newly implemented systems may require several months to generate sufficient operational evidence, complete internal audits and address identified gaps. The preparation period depends on system maturity, organizational complexity and audit scope.",
  ],
  [
    "Is a management system audit checklist mandatory under ISO standards?",
    "ISO management system standards generally do not prescribe a mandatory checklist format. Organizations can develop their own checklists based on applicable standards, internal procedures and operational requirements. ISO 19011 provides auditing guidance, but checklists should not restrict the assessment of relevant processes or evidence.",
  ],
  [
    "How many months of records should be available before an independent audit?",
    "There is no universal minimum record period for every independent management system audit. For initial ISO certification assessments, some certification bodies expect approximately two to three months of operational records. Organizations should confirm the required evidence period beforehand and ensure records demonstrate consistent implementation of relevant controls.",
  ],
  [
    "Can an external consultant conduct internal audits before an independent assessment?",
    "Yes. Organizations can outsource internal audits to competent external professionals, provided objectivity and impartiality are maintained. This can be particularly useful for organizations with limited internal auditing resources. However, management remains responsible for maintaining the audit programme and addressing identified issues.",
  ],
  [
    "Can a management system audit be conducted remotely?",
    "Yes, management system audits can be conducted remotely or through a combination of remote and on-site activities where appropriate. Organizations should prepare secure document access, reliable communication tools and relevant personnel. Physical verification may still be necessary where operational controls cannot be adequately assessed remotely.",
  ],
  [
    "Can one audit checklist cover ISO 9001, ISO 14001 and ISO 45001?",
    "Yes. An integrated management system audit checklist can address common requirements across quality, environmental and occupational health and safety management systems. However, it must also incorporate standard-specific requirements, including customer-related controls, environmental aspects, occupational hazards and worker participation, where applicable.",
  ],
  [
    "Is a quality manual required for a management system audit?",
    "A standalone quality manual is not universally mandatory. Organizations must maintain the documented information required by their applicable standards and necessary for effective system operation. However, a quality manual may still be required under specific industry standards, contractual obligations or internal procedures.",
  ],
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

function AuditGraphic({ src, alt }) {
  return (
    <figure className="article-graphic">
      <a className="article-graphic-link" href={src} target="_blank" rel="noreferrer" title="Open full-size graphic">
        <img src={src} alt={alt} width="1491" height="1055" loading="lazy" decoding="async" />
        <img className="article-graphic-logo" src="/Logo.webp" alt="" width="1600" height="398" loading="lazy" decoding="async" />
      </a>
    </figure>
  );
}

export default function AuditChecklist({ post }) {
  return (
    <ArticleLayout post={post} sections={sections} inquiry={inquiry} supportingImages={infographicPaths}>
      <section id="quick-summary" className="article-summary" aria-labelledby="summary-title" data-blog-reveal>
        <h2 id="summary-title"><FiCheckCircle aria-hidden="true" />Quick Summary</h2>
        <AuditGraphic {...infographics.overview} />
        <ul>
          <li>
            <strong>A management system audit checklist should cover 16 essential areas:</strong>{" "}
            These include organizational context, leadership, risk management, regulatory compliance, operational controls,
            employee competence, document control, performance evaluation, internal audits, management reviews, corrective
            actions and continual improvement.
          </li>
          <li>
            <strong>Tailor the checklist to applicable audit requirements:</strong>{" "}
            Confirm the audit scope, relevant ISO standards, standard editions, regulatory obligations and contractual
            requirements before preparation. Organizations in Saudi Arabia should also consider applicable local regulations
            and industry-specific client requirements.
          </li>
          <li>
            <strong>Documentation alone does not demonstrate compliance:</strong>{" "}
            Independent auditors evaluate whether established procedures and operational controls are implemented effectively.
            Prepare supporting evidence, including completed inspection records, training records, calibration certificates
            and performance reports, rather than relying solely on approved policies and procedures.
          </li>
          <li>
            <strong>Assign responsibilities and organize evidence before the audit:</strong>{" "}
            Allocate checklist items to relevant process owners, maintain an evidence register, verify employee awareness
            and review outstanding corrective actions. Ensure supporting records, responsible personnel and relevant
            facilities are accessible during the assessment.
          </li>
          <li>
            <strong>Evaluate audit readiness based on evidence and risk:</strong>{" "}
            Classify checklist items as ready, verification pending, action required or not applicable. Prioritize
            unresolved issues according to their impact on compliance, safety, quality and management system effectiveness
            rather than relying solely on checklist completion percentages.
          </li>
        </ul>
        <Link className="blog-button blog-button-primary article-summary-action" to={inquiry.to}>
          Ask about a management system audit
        </Link>
      </section>

      <section id="checklist">
        <h2>What Should a Management System Audit Checklist Include?</h2>
        <p>
          A management system audit checklist should cover the following areas, with each item assessed against the applicable
          management system standard, internal procedures and relevant regulatory or contractual requirements.
        </p>
        <AuditGraphic {...infographics.areasOneToEight} />
        <ArticleTable
          caption="Management system audit checklist"
          columns={["Audit Area", "What to Verify", "Examples of Supporting Evidence"]}
          rows={checklist}
        />
        <p>
          Not every checklist item applies equally to every management system. For example, environmental impact controls
          and emergency preparedness requirements must be assessed according to the applicable environmental or occupational
          health and safety criteria.
        </p>
        <p>
          <a href="https://www.iso.org/standard/19011">ISO 19011</a> provides guidance for auditing management systems,
          while standards such as ISO 9001, ISO 14001 and ISO 45001 establish requirements for their respective management systems.
        </p>
        <AuditGraphic {...infographics.areasNineToSixteen} />
      </section>

      <aside className="article-contact" aria-labelledby="audit-scope-callout">
        <BlogContactBand
          headingId="audit-scope-callout"
          heading="Independent management system audits"
          description="See how GLOBAQ tests the controls covered in this checklist, from reviewing records and interviewing staff to reporting findings."
        >
          <Link className="blog-button blog-button-primary" to={AUDIT_SERVICES}>Explore management system audits</Link>
        </BlogContactBand>
      </aside>

      <section id="documents">
        <h2>Documents and Records to Prepare Before a Management System Audit</h2>
        <p>
          The organization should make relevant documented information available before the audit. The exact documentation
          required depends on the applicable standards, organizational activities and agreed audit scope.
        </p>
        <p>Typical documents and records include:</p>
        <ul>
          <li>Management system scope, policies and objectives.</li>
          <li>Organizational structure and assigned responsibilities.</li>
          <li>Approved procedures, process maps and work instructions.</li>
          <li>Risk assessments and applicable compliance obligations.</li>
          <li>Training, competency and qualification records.</li>
          <li>Equipment maintenance and calibration records, where applicable.</li>
          <li>Operational, inspection and monitoring records.</li>
          <li>Performance indicators and evaluation reports.</li>
          <li>Internal audit programmes and completed audit reports.</li>
          <li>Management review minutes and resulting actions.</li>
          <li>Previous audit findings and corrective action records.</li>
        </ul>
        <p>
          Documents describe how processes are intended to operate. Records provide evidence of what actually occurred.
          Both should be available where relevant to the audit criteria.
        </p>
        <p>
          An approved inspection procedure, for example, does not demonstrate that inspections have been completed.
          The organization should also be able to provide relevant inspection records and demonstrate that the procedure is followed.
        </p>
        <AuditGraphic {...infographics.documents} />
      </section>

      <section id="preparation">
        <h2>How to Prepare for an Independent Management System Audit?</h2>
        <ol className="article-steps">
          <li>
            <h3>Confirm the Audit Scope and Criteria</h3>
            <p>
              Before starting preparation, confirm which management systems, departments, locations, processes and activities
              will be assessed.
            </p>
            <p>Establish the applicable:</p>
            <ul>
              <li>Management system standards and editions.</li>
              <li>Internal policies and procedures.</li>
              <li>Regulatory and statutory obligations.</li>
              <li>Client and contractual requirements.</li>
              <li>Agreed assessment objectives and boundaries.</li>
            </ul>
            <p>
              Organizations undergoing a transition to a revised ISO standard should confirm which edition applies to the
              upcoming audit rather than assuming that the latest published edition is automatically the assessment criterion.
            </p>
          </li>
          <li>
            <h3>Assign Responsibilities and Organize Audit Evidence</h3>
            <p>
              Assign a responsible person to each applicable checklist area. Process owners should review their documentation,
              confirm implementation and identify unresolved issues.
            </p>
            <p>Maintain a central evidence register so relevant records can be located quickly during the assessment.</p>
            <p>A simple preparation register may include:</p>
            <ArticleTable
              caption="Example audit evidence register"
              columns={["Checklist Item", "Responsible Person", "Evidence Reference", "Status"]}
              rows={evidenceRegister}
            />
            <p>Add target completion dates to unresolved items and ensure authorized personnel can access the supporting evidence.</p>
          </li>
          <li>
            <h3>Verify That Management System Controls Are Implemented</h3>
            <p>
              Review selected operational records and workplace activities to determine whether employees follow established procedures.
            </p>
            <p>For example, verify that:</p>
            <ul>
              <li>Employees use current approved work instructions.</li>
              <li>Required inspections and approvals are completed.</li>
              <li>Equipment is maintained and suitable for its intended use.</li>
              <li>Operational records are accurate and traceable.</li>
              <li>Applicable risk and compliance controls are implemented.</li>
            </ul>
            <p>
              Do not limit preparation to records examined during previous audits. Independent auditors may select different
              records, interview different employees or examine other processes within the agreed scope.
            </p>
          </li>
          <li>
            <h3>Review Internal Audits and Outstanding Corrective Actions</h3>
            <p>Check whether applicable internal audits and management reviews have been completed as planned.</p>
            <p>
              Review previous audit findings, outstanding actions and evidence of corrective action effectiveness. Identify
              unresolved issues that could affect compliance, operational performance or the effectiveness of the management system.
            </p>
            <p>
              If records are missing, investigate the reason and establish appropriate action. Do not backdate, fabricate
              or alter records to create an appearance of compliance.
            </p>
            <p>Outstanding actions should be accurately documented, assigned and communicated to management.</p>
          </li>
          <li>
            <h3>Prepare Employees and Coordinate Audit Arrangements</h3>
            <p>
              Process owners and relevant employees should understand their responsibilities, applicable procedures and the
              records associated with their work.
            </p>
            <p>
              Employees do not need memorized answers. They should be able to explain how their activities are performed
              and demonstrate the relevant controls.
            </p>
            <p>
              Before the audit, confirm the assessment schedule, personnel availability, site access, document permissions
              and any confidentiality or safety arrangements required by the audit team.
            </p>
          </li>
        </ol>
        <AuditGraphic {...infographics.preparation} />
      </section>

      <aside className="article-contact" aria-labelledby="audit-training-callout">
        <BlogContactBand
          headingId="audit-training-callout"
          heading="ISO internal auditor training for your team"
          description="Learn to plan internal audits, interview process owners, and review evidence before an independent assessment."
        >
          <Link className="blog-button blog-button-primary" to="/services/trainings/iso-internal-auditor-training/">
            Explore internal auditor training
          </Link>
        </BlogContactBand>
      </aside>

      <section id="example">
        <h2>Management System Audit Checklist Example</h2>
        <p>Consider an illustrative example involving measuring equipment used by an EPC contractor.</p>
        <p>
          The organization has an approved calibration procedure and an equipment register. However, a review of inspection
          records identifies equipment that was used after its required calibration date had expired.
        </p>
        <ArticleTable
          caption="Calibration readiness example"
          columns={["Verification Area", "Evidence or Finding"]}
          rows={calibrationExample}
        />
        <p>
          This example demonstrates why reviewing documents alone is insufficient. Although the procedure and equipment
          register exist, the implementation records reveal a potential control failure.
        </p>
        <p>
          Connecting each applicable requirement to actual operational evidence helps organizations identify such gaps
          before an independent assessment.
        </p>
      </section>

      <section id="readiness">
        <h2>How to Determine Whether Your Organization Is Audit-Ready?</h2>
        <p>
          Use the management system audit checklist to classify preparation status based on available evidence and the
          significance of identified gaps.
        </p>
        <ArticleTable
          caption="Audit readiness classifications"
          columns={["Readiness Status", "Meaning", "Required Action"]}
          rows={readiness}
        />
        <p>
          Prioritize unresolved issues according to their potential impact on regulatory compliance, safety, product or
          service quality and management system effectiveness.
        </p>
        <p>
          An organization should not rely on an overall checklist completion percentage alone. A significant unresolved
          control failure may be more important than several minor documentation issues.
        </p>
        <p>
          This readiness classification is an internal preparation tool, not an official ISO audit grading system or a
          guarantee of conformity.
        </p>
      </section>

      <section id="saudi-arabia">
        <h2>Preparing for Management System Audits in Saudi Arabia</h2>
        <p>
          Organizations operating in Saudi Arabia should consider applicable local regulations, industry-specific
          obligations and client requirements when preparing for an independent management system audit.
        </p>
        <p>
          For industrial organizations and EPC contractors, relevant evidence may include operating permits, workforce
          competency records, environmental compliance documentation, occupational health and safety controls and
          contractual quality requirements.
        </p>
        <p>
          The checklist should reflect the organization&apos;s actual activities and applicable obligations rather than
          assume that every Saudi organization follows identical requirements.
        </p>
        <p>
          Client-specific project quality and safety requirements should also be included where they form part of the
          agreed audit criteria. However, a general management system audit checklist does not replace a dedicated
          project quality or safety assessment.
        </p>
      </section>

      <section id="audit-services">
        <h2>Need Professional Management System Audit Services in Saudi Arabia?</h2>
        <p>
          A well-prepared checklist helps identify potential gaps, but an independent assessment provides an objective
          evaluation of your management system’s conformity, implementation and effectiveness.
        </p>
        <p>
          GLOBAQ offers specialized assessment services tailored to organizations, industrial facilities and EPC contractors
          across Saudi Arabia:
        </p>
        <ul>
          <li>
            <Link to={AUDIT_SERVICES}>Management System Audits</Link>: Evaluate management system effectiveness,
            identify compliance gaps and verify operational controls.
          </li>
          <li>
            <Link to={AUDIT_SERVICES + "vendor-assessment/"}>Vendor Assessment</Link>: Assess supplier quality management
            systems, technical capabilities and compliance with procurement requirements.
          </li>
          <li>
            <Link to={AUDIT_SERVICES + "project-quality-assessments/"}>Project Quality Assessments</Link>: Evaluate project
            quality controls and conformity with applicable contractual requirements, including Saudi Aramco Schedule Q.
          </li>
          <li>
            <Link to={AUDIT_SERVICES + "project-safety-assessment/"}>Project Safety Assessments</Link>: Assess project
            safety management practices, operational risk controls and applicable Schedule D requirements.
          </li>
        </ul>
        <p>
          <strong>Partner with GLOBAQ</strong> to identify compliance gaps, strengthen operational controls and improve audit
          readiness through independent, evidence-based professional assessments.
        </p>
      </section>

      <section id="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="article-faq">
          {faqs.map(([question, answer]) => (
            <div className="article-faq-item" key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="article-contact" aria-labelledby="article-contact-title">
        <BlogContactBand
          headingId="article-contact-title"
          heading="Request a management system audit in Saudi Arabia"
          description="Send us your target audit dates and any gaps you found in the checklist so we can help plan the assessment."
        >
          <Link className="blog-button blog-button-primary" to={inquiry.to}>Request an audit</Link>
        </BlogContactBand>
      </aside>
    </ArticleLayout>
  );
}
