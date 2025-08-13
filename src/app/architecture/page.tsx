// app/architecture/page.tsx
import { Section } from '@/components/Section';
import { GlassCard } from '@/components/GlassCard';
import { Layers, ServerCog, Boxes, ShieldCheck } from 'lucide-react';

export default function ArchitecturePage() {
  return (
    <>
      <Section
        kicker="Architecture"
        title="Reference platform blueprint"
        subtitle="A layered, event‑driven architecture with policy‑first controls and composable services."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <GlassCard>
            <div className="flex items-start gap-3">
              <Layers className="mt-1 text-brand-400" />
              <div>
                <h3 className="text-lg font-semibold">Core Layers</h3>
                <p className="mt-1 text-muted">
                  Ingestion → Storage → Processing → Semantics → AI/Agents → Experience.
                </p>
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="flex items-start gap-3">
              <Boxes className="mt-1 text-brand-400" />
              <div>
                <h3 className="text-lg font-semibold">Event Backbone</h3>
                <p className="mt-1 text-muted">
                  Streaming, CDC, and pub/sub to unify real‑time and batch across domains.
                </p>
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="flex items-start gap-3">
              <ServerCog className="mt-1 text-brand-400" />
              <div>
                <h3 className="text-lg font-semibold">Runtime & Ops</h3>
                <p className="mt-1 text-muted">
                  Containerized services, autoscaling inference gateways, and IaC pipelines.
                </p>
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 text-brand-400" />
              <div>
                <h3 className="text-lg font-semibold">Governance</h3>
                <p className="mt-1 text-muted">
                  Policy‑as‑code, RBAC/ABAC, secrets management, and continuous compliance.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
