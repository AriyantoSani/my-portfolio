import { permanentRedirect } from "next/navigation";

export default function LegacyI2CAssessmentPage() {
  permanentRedirect("/projects/i2c-studio/");
}
