import AuditAssistancePage from "./AuditAssistancePage";
import { internal } from "./content.json";

const image = {
  src: "/blog-media/audit-desk.webp",
  fetchPriority: "high",
  width: 1152,
  height: 768,
  alt: "Documents laid out for an audit review",
};

export default function ISOInternalAudits() {
  return <AuditAssistancePage content={internal} image={image} service="internal" />;
}
