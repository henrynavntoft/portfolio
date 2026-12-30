import { Metadata } from "next";
import PrivacyContent from "../components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy | Henry Navntoft",
  alternates: { canonical: "https://www.henrynavntoft.dk/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
