import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <div className="min-h-screen bg-obsidian py-16 text-ink-light">
      <Container>
        <div className="space-y-4">
          <div className="h-6 w-48 rounded bg-slate-deep" />
          <div className="h-12 max-w-xl rounded bg-slate-deep" />
          <div className="h-[360px] rounded-2xl border border-border-dark bg-slate-deep" />
        </div>
      </Container>
    </div>
  );
}
