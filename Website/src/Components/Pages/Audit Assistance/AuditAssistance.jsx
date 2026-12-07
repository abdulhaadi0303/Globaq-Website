import AuditAssistancePage from "./AuditAssistancePage";
import { landing } from "./content.json";

const image = {
  src: "/home-media/iso-audit-readiness.webp",
  mobileSrc: "/home-media/iso-audit-readiness-mobile.webp",
  focus: "sm:object-[65%_center]",
  fetchPriority: "high",
  width: 1920,
  height: 819,
  alt: "An auditor and a quality manager reviewing an evidence register and process map",
};

export default function AuditAssistance() {
  return <AuditAssistancePage content={landing} image={image} />;
}
