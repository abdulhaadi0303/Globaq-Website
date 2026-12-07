import "../../styles/routes.css";
import SEO from "../../SEO";
import PageSchema from "../../PageSchema";
import { services } from "./content.json";

const path = services.thirdParty.link.to;
const description = "Expert preparation for ISO third-party and certification audits, including gap analysis, pre-assessment audits, and corrective action guidance.";

function ISOThirdPartyAudits() {
    return (
        <div className="page-container">
            <SEO
                title="ISO Third-Party Audits | Globaq"
                description={description}
                path={path}
            />

        <PageSchema
            id="page-schema-service"
            data={{
                "@context": "https://schema.org",
                "@type": "Service",
                name: "ISO Third-Party Audits",
                description,
                provider: { "@type": "LocalBusiness", name: "GLOBAQ KSA", url: "https://globaqksa.com" },
                areaServed: { "@type": "Country", name: "Saudi Arabia" },
                url: `https://globaqksa.com${path}`,
            }}
        />

            <div className="textbox">
            <h1>ISO Third-Party Audits</h1>
            <p>
                Successfully navigating third-party audits, certification audits, etc. can be challenging. While
                internal audits are often mandated to prepare organizations, ensuring true readiness requires
                expert insight.
            </p>
            <p>
                GLOBAQ consultancy services in Saudi Arabia specialize in preparing companies for ISO
                certification audits. Our experts, experienced in conducting third-party audits themselves,
                understand the critical areas that require attention. We conduct thorough gap analyses and
                pre-assessment audits to identify weaknesses and &quot;grey areas&quot; within your management
                system. We then guide you through the necessary corrective actions, ensuring a smooth
                external assessment and driving continual improvement. Because effective auditing requires
                specialized skills and knowledge of the standards, GLOBAQ expertise is invaluable.
            </p>
            <p>
                Our pre-assessment services accurately gauge your readiness for certification, and we provide
                ongoing support even after the external audit to help you address any remaining gaps. We
                provide assistance programs for various management systems, including Quality, Environment,
                Occupational Health and Safety, Food Safety, Laboratory Quality Management System,
                Integrated Management Systems, etc. Contact us today to learn more about preparing for your
                ISO third-party audit in Saudi Arabia.
            </p>
            </div>
        </div>
    );
}

export default ISOThirdPartyAudits;
