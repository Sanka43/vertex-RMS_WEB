import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { pageMeta } from "@/components/ui/Breadcrumbs";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta("Terms of service", `Terms for using ${brand.full} on Cloud or Self-hosted.`, "/terms");

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      path="/terms"
      intro={`These terms cover the use of this website and of ${brand.name}, offered by ${brand.company} as Cloud or Self-hosted.`}
      sections={[
        { h: "Cloud subscription", p: ["Cloud is billed monthly or yearly and may start with a free trial. We host and run the app for you."] },
        { h: "Self-hosted licence", p: ["Self-hosted is a one-time licence to run the app on your own VPS. Our team installs it on your server.", "Three months of support are included. Updates after that period are paid and provided on request.", "You are responsible for your server, its security and your backups."] },
        { h: "Acceptable use", p: ["Use the app only for lawful business purposes and do not try to break, copy or resell it without our permission."] },
        { h: "Your data", p: ["Your business data belongs to you. Our privacy policy explains how we handle it."] },
        { h: "Liability", p: ["The app is provided as described on this website. We are not liable for losses caused by misuse, your own server setup or events outside our control, to the extent the law allows."] },
        { h: "Changes and contact", p: ["We will update this page when these terms change. Questions can be sent through the contact page."] },
      ]}
    />
  );
}
