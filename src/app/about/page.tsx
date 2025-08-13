import {
  Building2,
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  GraduationCap,
  UserRoundCheck,
  MessageSquare,
  BarChart3,
  CalendarCheck2,
  Shield,
  Wallet,
  BookOpen,
} from "lucide-react";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";

export default function AboutPage() {
  return (
    <>
      <Section
        kicker="About"
        title="The OneInteliX Vision"
        subtitle="A management‑centric university ecosystem that unifies operations across all stakeholders."
      >
        <GlassCard>
          <div className="flex items-start gap-3">
            <Building2 className="h-6 w-6 text-brand-400 shrink-0 mt-1" />
            <p className="text-muted">
              OneInteliX is a unified, management‑focused platform for universities that brings data, workflows, communications, and compliance together—so leadership gains real‑time visibility while students, CDC, faculty, recruiters, parents, and alumni experience connected, outcome‑driven journeys.
            </p>
          </div>
        </GlassCard>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <LayoutDashboard className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Management Hub</h3>
            <p className="mt-2 text-muted">
              The central console for cross-suite analytics, workflow orchestration, role-based access, and policy enforcement.
            </p>
          </GlassCard>
          <GlassCard>
            <Users className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Stakeholder-Centric</h3>
            <p className="mt-2 text-muted">
              Designed for all stakeholders with clear outcomes and connected experiences across the student lifecycle.
            </p>
          </GlassCard>
          <GlassCard>
            <Shield className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Trust by Design</h3>
            <p className="mt-2 text-muted">
              Built-in governance, audit trails, and secure communications ensure compliance without slowing delivery.
            </p>
          </GlassCard>
        </div>
      </Section>

      <Section
        title="Products at a Glance"
        subtitle="One product per suite—fully integrated through the Management Hub."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <BriefcaseBusiness className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Career Suite</h3>
            <p className="mt-2 text-muted">
              Placements, recruiter collaboration, CDC coordination, alumni engagement, and mentorship.
            </p>
          </GlassCard>

          <GlassCard>
            <GraduationCap className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Student Life Suite</h3>
            <p className="mt-2 text-muted">
              Profiles, lifecycle tracking, attendance follow-ups, wellbeing, and academic records.
            </p>
          </GlassCard>

          <GlassCard>
            <UserRoundCheck className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Faculty & Mentorship Suite</h3>
            <p className="mt-2 text-muted">
              Faculty profiles, scheduling, teaching resources, performance, and mentor assignments.
            </p>
          </GlassCard>

          <GlassCard>
            <MessageSquare className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Communication Suite</h3>
            <p className="mt-2 text-muted">
              Multi‑channel notifications, alerts, messaging, AI FAQs, ticketing, and escalation.
            </p>
          </GlassCard>

          <GlassCard>
            <BarChart3 className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Analytics & Insights Suite</h3>
            <p className="mt-2 text-muted">
              Cross‑suite analytics, dashboards, KPI tracking, trends, and tailored insights.
            </p>
          </GlassCard>

          <GlassCard>
            <CalendarCheck2 className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Operations Suite</h3>
            <p className="mt-2 text-muted">
              Room and resource booking, event/interview calendars, online exams, and anti‑malpractice controls.
            </p>
          </GlassCard>

          <GlassCard>
            <Shield className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Compliance & Security Suite</h3>
            <p className="mt-2 text-muted">
              Data privacy, role‑based access, audit logging, secure channels, and regulatory adherence.
            </p>
          </GlassCard>

          <GlassCard>
            <Wallet className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Financial Suite</h3>
            <p className="mt-2 text-muted">
              Fee collections, scholarships and aid, reimbursements, and financial reporting.
            </p>
          </GlassCard>

          <GlassCard>
            <BookOpen className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">Learning & Extracurricular Suite</h3>
            <p className="mt-2 text-muted">
              Library and digital resources, events and clubs, research projects, and grants.
            </p>
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
