import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";

const STEPS = [
  {
    num: "Step 01",
    title: "Tell us your problem",
    body: `Select your device and issue right here, or reach us directly on ${BUSINESS.contacts.primary.displayNumber}.`,
  },
  {
    num: "Step 02",
    title: "Get your device checked",
    body: "Bring your device to Plot No. 78 in Old Pallavaram so bench inspection identifies the issue cleanly.",
  },
  {
    num: "Step 03",
    title: "Approve and get it repaired",
    body: "Work proceeds only after your confirmation, followed by functional verification before handover.",
  },
] as const;

export function HowItWorks() {
  return (
    <div>
      <SectionHeading
        headingId="process-heading"
        tone="auto"
        label="How It Works"
        title="Simple, clear repair steps."
        description="Message us before leaving home or walk straight into our Pallava Garden workshop."
      />

      <ol className="mt-7 space-y-4">
        {STEPS.map((step) => (
          <li
            key={step.num}
            className="rounded-xl border border-hairline bg-canvas p-4 sm:p-5"
          >
            <div className="font-mono text-xs font-semibold text-brand-link">{step.num}</div>
            <h3 className="mt-1 font-display text-lg font-semibold text-ink">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{step.body}</p>
          </li>
        ))}
      </ol>

      <p className="mt-4 rounded-xl border border-hairline bg-surface-recessed/70 px-4 py-3 text-xs leading-relaxed text-ink-muted-ui">
        {BUSINESS.standardProcess.standardTerms[0]}{" "}
        {BUSINESS.standardProcess.standardTerms[2]}
      </p>
    </div>
  );
}
