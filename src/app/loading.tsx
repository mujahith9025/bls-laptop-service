import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <div className="min-h-screen bg-canvas py-16 text-ink">
      <Container>
        <div className="space-y-4">
          <div className="h-6 w-48 rounded bg-surface-recessed" />
          <div className="h-12 max-w-xl rounded bg-surface-recessed" />
          <div className="h-[360px] rounded-2xl border border-hairline bg-surface" />
        </div>
      </Container>
    </div>
  );
}
