import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { BrandMark } from '@/components/brand/BrandMark'

export const metadata: Metadata = {
  title: 'Privacy Policy · SafePay Sync',
  description: 'How the SafePay Sync Chrome extension collects, uses and protects your data.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = '17 December 2026'

const INBOX_HOSTS = [
  'business.paytm.com',
  'dashboard.paytm.com',
  'enterprise.bharatpe.in',
  'payments-tesseract.bharatpe.in',
  'payments-tesseract.bharatpe.co.in',
  'pay.google.com',
]

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-qp-surface px-4 py-10 text-qp-ink">
      <article className="mx-auto max-w-3xl rounded-qp-card border border-qp-border bg-qp-card p-6 sm:p-10">
        <header className="mb-8 flex items-center gap-3 border-b border-qp-border pb-6">
          <BrandMark size={36} className="shrink-0" />
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-qp-subtle">SafePay Sync</p>
            <h1 className="text-2xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="mt-1 text-sm text-qp-subtle">Last updated: {LAST_UPDATED}</p>
          </div>
        </header>

        <div className="space-y-8 text-[15px] leading-relaxed text-qp-ink-2">
          <Section title="About this policy">
            <p>
              This policy explains how the SafePay Sync Chrome extension and the SafePay service handle your
              information. SafePay Sync reads the payments arriving in your own signed-in bank payment inboxes and adds
              their bank reference numbers to your SafePay account, so you can verify them against your business
              records. The extension never moves money.
            </p>
          </Section>

          <Section title="Information we collect">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-qp-ink">Account details:</strong> your SafePay username and the UPI address you
                enter for each channel you turn on.
              </li>
              <li>
                <strong className="text-qp-ink">Payment information:</strong> the bank reference number (UTR) and amount
                of each successful payment shown in your inbox.
              </li>
              <li>
                <strong className="text-qp-ink">Sign-in information:</strong> your password and, if enabled, your
                authenticator code, used to sign in to SafePay; and the device token SafePay issues for each channel.
              </li>
              <li>
                <strong className="text-qp-ink">Inbox content:</strong> the transaction lists on your payment inbox
                pages, read only to find successful payments.
              </li>
            </ul>
          </Section>

          <Section title="How we use it">
            <p>
              We use this information only to sync payment references from your own inbox into your SafePay account and
              to let you verify those payments against your business. We do not use it for advertising, profiling,
              creditworthiness or lending decisions, or any purpose unrelated to that single purpose.
            </p>
          </Section>

          <Section title="Where the data goes">
            <p>
              Payment references and sign-in requests are sent over HTTPS to the SafePay service at{' '}
              <code className="rounded-qp bg-qp-muted px-1.5 py-0.5 text-sm text-qp-ink">api.safepay247.com</code>, which
              stores them in your SafePay account.
            </p>
            <p className="mt-3">
              The extension reads these inbox sites only after you turn on the matching channel, using the session you
              are already signed in with:
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {INBOX_HOSTS.map((host) => (
                <li key={host}>
                  <code className="rounded-qp bg-qp-muted px-1.5 py-0.5 text-sm text-qp-ink">{host}</code>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="What is stored on your device">
            <p>
              The extension keeps your selected channels, their UPI addresses and device tokens, your saved username and
              recent payment references in Chrome&apos;s local extension storage. Your password is kept only in session
              storage, which Chrome clears when the browser closes.
            </p>
          </Section>

          <Section title="Sharing">
            <p>
              We do not sell or transfer your data to third parties. Your data is shared only with the SafePay service
              that operates your account, as described above.
            </p>
          </Section>

          <Section title="Your choices">
            <ul className="list-disc space-y-2 pl-5">
              <li>Turn off a channel at any time to stop collecting payments and disable that UPI in SafePay.</li>
              <li>Sign out of the extension to stop syncing on that browser.</li>
              <li>
                Ask your SafePay administrator to revoke your extension devices, which immediately cuts off syncing.
              </li>
              <li>Uninstall the extension to remove its locally stored data from Chrome.</li>
            </ul>
          </Section>

          <Section title="Contact">
            <p>
              For questions about this policy or your data, contact the SafePay team that provided your account.
            </p>
          </Section>
        </div>
      </article>
    </main>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-qp-ink">{title}</h2>
      {children}
    </section>
  )
}
