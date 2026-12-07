import type { Metadata } from "next";
import { LegalPage, CONTACT_EMAIL } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy Policy · Stagger" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="DECEMBER 7, 2026">
      <p>
        Stagger is a small personal tool that sends personalized emails from your own Gmail account on a schedule
        you set. This page explains what data it uses and why.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Your Google account basics:</strong> your name and email address, used to sign you in.</li>
        <li><strong>A Gmail access token:</strong> a refresh token Google issues when you approve access, stored so Stagger can send your scheduled emails while you are offline.</li>
        <li><strong>What you put into Stagger:</strong> campaign names, email subjects and bodies, attachments you upload, and the contact lists you paste in (names, email addresses, titles, companies and any custom lines).</li>
        <li><strong>Send results:</strong> when each email was sent, its Gmail message ID, and any send error.</li>
        <li><strong>Open tracking, only if you turn it on for a campaign:</strong> a small image in the email that records when it was loaded.</li>
        <li><strong>Reply tracking, only if you turn it on:</strong> the headers of messages in threads Stagger started (sender and date), used only to mark a contact as replied. Stagger never reads the body of any email.</li>
      </ul>

      <h2>How we use Google user data</h2>
      <p>
        Stagger uses Gmail access only to send the emails you schedule and, if you enable it, to detect replies to
        those emails. It does not read, store or analyze the content of your inbox. Stagger&apos;s use and transfer of
        information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. Google user data is never sold, used for advertising, used to
        train AI models, or shared with anyone except as needed to run the service.
      </p>

      <h2>Where data is stored</h2>
      <p>
        Data is stored in Supabase (database and file storage) and the app runs on Vercel. Both are only used to
        operate Stagger. Connections are encrypted in transit.
      </p>

      <h2>Deleting your data</h2>
      <p>
        You can delete any campaign and its contacts from inside the app at any time. You can revoke Stagger&apos;s Gmail
        access from Settings or from your{" "}
        <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">Google account permissions</a>.
        To delete your account and everything stored with it, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Contact</h2>
      <p>Questions about this policy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </LegalPage>
  );
}
