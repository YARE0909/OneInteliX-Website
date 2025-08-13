// app/products/page.tsx
import { Section } from '@/components/Section';
import { GlassCard } from '@/components/GlassCard';
import { Database, Bot, Workflow, LineChart } from 'lucide-react';

const products = [
  {
    icon: Database,
    name: 'DataHub',
    blurb: 'Metadata, lineage, catalogs, and contracts to power trusted data products.',
  },
  {
    icon: Bot,
    name: 'ModelHub',
    blurb: 'Feature store, model registry, evaluation, and versioned deployments.',
  },
  {
    icon: Workflow,
    name: 'FlowOps',
    blurb: 'Orchestrate pipelines, agents, and services with policy‑aware automation.',
  },
  {
    icon: LineChart,
    name: 'Observa',
    blurb: 'Unified telemetry for quality, performance, cost, and compliance.',
  },
];

export default function ProductsPage() {
  return (
    <>
      <Section
        kicker="Products"
        title="Explore the OneInteliX suite"
        subtitle="Adopt incrementally or deploy the full stack for maximum leverage."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {products.map((p) => (
            <GlassCard key={p.name}>
              <div className="flex items-start gap-3">
                <p.icon className="mt-1 text-brand-400" />
                <div>
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1 text-muted">{p.blurb}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>
    </>
  );
}
