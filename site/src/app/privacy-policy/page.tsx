import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { pageMeta } from "@/components/ui/Breadcrumbs";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta("Privacy policy", `How ${brand.full} handles personal data on this website and in the ${brand.name} app.`, "/privacy-policy");

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy-policy"
      intro={`This policy explains how ${brand.company} handles personal data when you use this website and the ${brand.name} restaurant management system.`}
      sections={[
        { h: "Who we are", p: [`${brand.name} is a product of ${brand.company}. You can reach us through the contact page.`] },
        { h: "Data we collect on this website", p: ["When you fill in the contact or demo form, we receive the details you enter, such as your name, email, phone number and message.", "We use these details only to reply to you and to arrange a demo."] },
        { h: "Data in the app", p: [`On Cloud, ${brand.company} hosts the app and stores your business data on your behalf.`, "On Self-hosted, the app runs on your own server. Your data stays on that server and you control it, including backups."] },
        { h: "Customer data you store", p: [`Restaurants using ${brand.name} decide what customer details they record. The app lets staff anonymise a customer's personal details on request.`] },
        { h: "Sharing", p: ["We do not sell personal data. We share it only where needed to run the service or where the law requires it."] },
        { h: "Your rights", p: ["You can ask to see, correct or delete the personal data we hold about you. Use the contact page to make a request."] },
        { h: "Changes", p: ["We will update this page when this policy changes."] },
      ]}
    />
  );
}
