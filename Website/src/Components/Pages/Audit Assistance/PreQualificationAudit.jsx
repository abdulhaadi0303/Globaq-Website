import AuditAssistancePage from "./AuditAssistancePage";
import { preQualification } from "./content.json";

const image = {
  src: "/home-media/industrial-inspection.webp",
  mobileSrc: "/home-media/industrial-inspection-mobile.webp",
  focus: "sm:object-[74%_center]",
  fetchPriority: "high",
  width: 1920,
  height: 819,
  alt: "Two engineers inspecting a steel flange against a technical drawing",
};

export default function PreQualificationAudit() {
  return <AuditAssistancePage content={preQualification} image={image} service="preQualification" />;
}
