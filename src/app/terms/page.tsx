import type { Metadata } from "next";
import { LegalPage, CONTACT_EMAIL } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms of Service · Stagger" };

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="DECEMBER 7, 2026">
      <p>By using Stagger you agree to these terms.</p>

      <h2>What Stagger is</h2>
      <p>
        Stagger is a free, personal tool for sending individually addressed emails from your own Gmail account on a
        schedule. It is provided as is, with no guarantee of uptime or that every email will be delivered.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Only email people you have a legitimate reason to contact, and follow applicable anti-spam laws such as CAN-SPAM.</li>
        <li>Stop emailing anyone who asks you to.</li>
        <li>Follow Gmail&apos;s own sending limits and policies. Stagger paces sends, but you are responsible for what you send.</li>
        <li>Don&apos;t use Stagger for bulk marketing, harassment, phishing or anything illegal.</li>
      </ul>

      <h2>Your content</h2>
      <p>
        You own the emails and contact lists you put into Stagger. You give Stagger permission to store and process them
        only to send your emails. How data is handled is described in the <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Ending use</h2>
      <p>
        You can stop using Stagger and revoke its Gmail access at any time. Access may be removed for anyone who misuses
        the service.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, Stagger and its developer are not liable for lost emails, missed opportunities or
        other indirect damages from using the service.
      </p>

      <h2>Contact</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </LegalPage>
  );
}
