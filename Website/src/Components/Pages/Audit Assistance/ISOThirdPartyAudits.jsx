import AuditAssistancePage from "./AuditAssistancePage";
import { thirdParty } from "./content.json";

const image = {
  src: "/audit.webp",
  fetchPriority: "high",
  width: 1024,
  height: 536,
  alt: "Audit documents and a magnifying glass",
};

export default function ISOThirdPartyAudits() {
  return <AuditAssistancePage content={thirdParty} image={image} service="thirdParty" titleAccent="Certification Readiness" />;
}
