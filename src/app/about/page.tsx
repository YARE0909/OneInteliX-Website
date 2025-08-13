// app/about/page.tsx
import { Section } from '@/components/Section';
import { GlassCard } from '@/components/GlassCard';

export default function AboutPage() {
  return (
    <>
      <Section
        kicker="About"
        title="The OneInteliX Vision"
        subtitle="Accelerate intelligent outcomes by unifying data, AI, and automation into a cohesive ecosystem."
      >
        <GlassCard>
          <p className="text-muted">
            OneInteliX streamlines end‑to‑end AI delivery, from data acquisition and enrichment to model operations and runtime orchestration. Teams can build, deploy, and monitor at scale with enterprise‑grade guardrails.
          </p>
        </GlassCard>
      </Section>

      <Section
        title="Principles"
        subtitle="Opinionated defaults, open interfaces, measurable reliability."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <h3 className="text-lg font-semibold">Composability</h3>
            <p className="mt-2 text-muted">Each capability is modular and API‑first, enabling mix‑and‑match adoption.</p>
          </GlassCard>
          <GlassCard>
            <h3 className="text-lg font-semibold">Observability</h3>
            <p className="mt-2 text-muted">Telemetry from data to decisions—latency, drift, cost, and policy adherence.</p>
          </GlassCard>
          <GlassCard>
            <h3 className="text-lg font-semibold">Governance</h3>
            <p className="mt-2 text-muted">Policy-as-code with transparent lineage and automated enforcement.</p>
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
