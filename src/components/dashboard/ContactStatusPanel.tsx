import type { ContactEndpointSnapshot } from "@/lib/dashboard/diagnostics";
import { EditorialBadge } from "@/components/ui/EditorialBadge";

interface ContactStatusPanelProps {
  contact: ContactEndpointSnapshot;
}

export function ContactStatusPanel({ contact }: ContactStatusPanelProps) {
  return (
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <h2 className="font-serif text-xl font-medium text-[var(--ink-primary)]">
          03 · Contact Endpoint Status
        </h2>
        <EditorialBadge variant="recessed">POST /api/contact</EditorialBadge>
      </div>

      <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-xs">
        <div className="flex items-center justify-between py-2.5">
          <dt className="font-mono text-[var(--ink-secondary)]">
            Email Delivery (RESEND_API_KEY)
          </dt>
          <dd>
            <EditorialBadge
              variant={contact.resendConfigured ? "solid" : "outline"}
            >
              {contact.resendConfigured ? "Resend Active" : "Local Log Mode"}
            </EditorialBadge>
          </dd>
        </div>

        <div className="flex items-center justify-between py-2.5">
          <dt className="font-mono text-[var(--ink-secondary)]">
            Rate Limiter Backend
          </dt>
          <dd>
            <EditorialBadge variant="recessed">
              {contact.rateLimiterBackend}
            </EditorialBadge>
          </dd>
        </div>

        <div className="flex items-center justify-between py-2.5">
          <dt className="font-mono text-[var(--ink-secondary)]">
            Honeypot & Origin Guard
          </dt>
          <dd>
            <EditorialBadge variant="solid">Enabled</EditorialBadge>
          </dd>
        </div>

        <div className="flex items-center justify-between py-2.5">
          <dt className="font-mono text-[var(--ink-secondary)]">
            Recipient Address
          </dt>
          <dd>
            <EditorialBadge variant="recessed">
              {contact.recipientConfigured ? "Configured" : "Unset"}
            </EditorialBadge>
          </dd>
        </div>
      </dl>
    </section>
  );
}
