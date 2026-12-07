import Link from "next/link";

// Shared layout for the privacy policy and terms pages. Google's OAuth branding
// review needs both to be public pages on the app's own domain.
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[720px] px-6 py-16">
      <Link href="/" className="text-sm text-muted">&larr; Stagger</Link>
      <h1 className="mb-2 mt-6 text-[36px] font-semibold tracking-[-0.03em]">{title}</h1>
      <p className="mono mb-10 text-xs tracking-[0.04em] text-dim">LAST UPDATED {updated}</p>
      <div className="flex flex-col gap-6 text-[15px] leading-[1.65] text-muted [&_h2]:mb-1 [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </main>
  );
}

export const CONTACT_EMAIL = "laythsarama05@gmail.com";
