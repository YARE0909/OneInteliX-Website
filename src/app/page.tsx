// app/page.tsx
import { ArrowRight, Cpu, Shield, Network } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';
import { Section } from '@/components/Section';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="mb-12 sm:mb-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="chip">OneInteliX Ecosystem</span>
          <h1 className="mt-3 text-balance text-4xl font-semibold sm:text-5xl">
            Intelligence, Orchestrated.
          </h1>
          <p className="mt-4 text-pretty text-muted">
            A unified platform for data, AI, and automation—built for scale, governed for trust, and designed for developers.
          </p>
          <div className="mt-6 flex flex-col md:flex md:flex-row items-center justify-center gap-3">
            <Link href="/products" className="btn btn-primary rounded-xl">
              Explore Products
              <ArrowRight size={16} />
            </Link>
            <Link href="/architecture" className="btn rounded-xl">
              Platform Architecture
            </Link>
          </div>
        </div>
      </section>

      <Section
        kicker="Highlights"
        title="What makes OneInteliX different"
        subtitle="Composable services with an opinionated reference architecture to accelerate delivery and reduce integration risk."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <Cpu className="mb-3 text-brand-400" />
            <h3 className="text-lg font-semibold">AI-Native</h3>
            <p className="mt-2 text-muted">
              Model hub, feature store, and inference gateways aligned with enterprise governance.
            </p>
          </GlassCard>
          <GlassCard>
            <Network className="mb-3 text-brand-400" />
            <h3 className="text-lg font-semibold">Data Fabric</h3>
            <p className="mt-2 text-muted">
              Unified metadata, lineage, and streaming pipelines for real-time and batch workloads.
            </p>
          </GlassCard>
          <GlassCard>
            <Shield className="mb-3 text-brand-400" />
            <h3 className="text-lg font-semibold">Trust by Design</h3>
            <p className="mt-2 text-muted">
              Role-based controls, policy-as-code, and audit-ready observability across the stack.
            </p>
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
