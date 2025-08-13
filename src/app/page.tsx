import {
  ArrowRight,
  Cpu,
  Shield,
  Network,
  LayoutDashboard,
  Users,
  WholeWord,
  BarChart3,
  Building2,
  Sparkles,
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { Section } from "@/components/Section";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="mb-12 sm:mb-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="chip whitespace-nowrap">
            OneInteliX University Management Ecosystem
          </span>
          <h1 className="mt-3 text-balance text-4xl font-semibold sm:text-5xl font-header">
            Intelligence Orchestrated
          </h1>
          <p className="mt-4 text-pretty text-muted">
            A unified, university ecosystem with the OneInteliX Management Hub
            at the core—providing real-time visibility, cross-suite analytics,
            workflow orchestration, role-based access, automation, and
            compliance.
          </p>
          <div className="mt-6 flex flex-col md:flex md:flex-row items-center justify-center gap-3">
            <Link href="/products" className="btn btn-primary rounded-xl">
              Explore Suites
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Icon ribbon under hero for quick visual context */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
            <span className="chip whitespace-nowrap">
              <LayoutDashboard className="h-5 w-5 text-brand-400" />
              <span className="text-sm">Management</span>
            </span>
            <span className="chip whitespace-nowrap">
              <Network className="h-5 w-5 text-brand-400" />
              <span className="text-sm">Cross-Suite</span>
            </span>
            <span className="chip whitespace-nowrap">
              <Shield className="h-5 w-5 text-brand-400" />
              <span className="text-sm">Compliance</span>
            </span>
            <span className="chip whitespace-nowrap">
              <BarChart3 className="h-5 w-5 text-brand-400" />
              <span className="text-sm">Analytics</span>
            </span>
            <span className="chip whitespace-nowrap">
              <Sparkles className="h-5 w-5 text-brand-400" />
              <span className="text-sm">Automation</span>
            </span>
          </div>
        </div>
      </section>

      <Section
        kicker="Why OneInteliX"
        title="Built for clarity, scale, and empathy"
        subtitle="A cohesive, flexible platform that unifies operations and supports every stakeholder with management-grade control."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <Building2 className="mb-3 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Unified by Design</h3>
            <p className="mt-2 text-muted">
              One product per suite minimizes fragmentation and reduces
              integration risk while keeping the ecosystem simple to run.
            </p>
          </GlassCard>

          <GlassCard>
            <Users className="mb-3 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Stakeholder-Centric</h3>
            <p className="mt-2 text-muted">
              Thoughtfully serves management, students, faculty, recruiters, parents,
              and alumni with connected experiences and clear outcomes.
            </p>
          </GlassCard>

          <GlassCard>
            <Cpu className="mb-3 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Scalable & Extensible</h3>
            <p className="mt-2 text-muted">
              Management Hub enables cross-suite analytics, interoperable
              workflows, and governance that adapts as the university grows.
            </p>
          </GlassCard>
        </div>

        {/* Optional: Secondary row showing tech pillars with icons */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <Network className="mb-3 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Connected Fabric</h3>
            <p className="mt-2 text-muted">
              Shared metadata, lineage, and streaming connect real-time and
              batch workloads across suites.
            </p>
          </GlassCard>
          <GlassCard>
            <Shield className="mb-3 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Trust by Design</h3>
            <p className="mt-2 text-muted">
              Role-based controls, policy-as-code, and audit-ready observability
              across the stack.
            </p>
          </GlassCard>
          <GlassCard>
            <WholeWord className="mb-3 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Global-Ready</h3>
            <p className="mt-2 text-muted">
              Configurable to institutional policies and regional regulations
              for streamlined rollouts.
            </p>
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
