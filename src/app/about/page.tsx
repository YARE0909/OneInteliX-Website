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
        title="The OneUniX Vision"
        subtitle="A unified, analytics driven, AI-powered university ecosystem unifying all stakeholders."
      >
        <GlassCard>
          <div className="flex items-start gap-3">
            <Building2 className="h-6 w-6 text-brand-400 shrink-0 mt-1" />
            <p className="text-muted">
              OneUniX is a seamless, scalable management platform empowering
              universities with AI-driven insights, automation, and connectivity
              across students, faculty, parents, career services, and
              administration for outcome-focused, connected experiences.
            </p>
          </div>
        </GlassCard>
      </Section>

      <Section
        title="Products at a Glance"
        subtitle="One product per suite—fully integrated for a seamless experience."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <GlassCard>
            <LayoutDashboard className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">StudentX</h3>
            <p className="mt-2 text-muted">
              Unified student portal for attendance, performance, hostel
              booking, event management and placement support with AI-powered
              personalized recommendations.
            </p>
          </GlassCard>

          <GlassCard>
            <BarChart3 className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">InsightX</h3>
            <p className="mt-2 text-muted">
              AI-powered analytics and business intelligence platform delivering
              dashboards, predictive models, sentiment analysis, and actionable
              insights.
            </p>
          </GlassCard>
          <GlassCard>
            <MessageSquare className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">CommX</h3>
            <p className="mt-2 text-muted">
              Centralized AI-moderated communication hub with chat, forums,
              announcements, video conferencing, and searchable knowledge base.
            </p>
          </GlassCard>
          <GlassCard>
            <UserRoundCheck className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">FacultyX</h3>
            <p className="mt-2 text-muted">
              Faculty and staff platform for course management, student
              tracking, grading, workload scheduling, and research collaboration
              powered by advanced analytics.
            </p>
          </GlassCard>
          <GlassCard>
            <UserRoundCheck className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">ParentX</h3>
            <p className="mt-2 text-muted">
              Parent portal delivering real-time academic progress, attendance
              updates, notifications, and AI-driven predictive insights with
              direct faculty communication.
            </p>
          </GlassCard>
          <GlassCard>
            <BookOpen className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">LearnX</h3>
            <p className="mt-2 text-muted">
              AI-driven LMS with adaptive learning, content recommendations,
              automated assessments, and virtual tutoring.
            </p>
          </GlassCard>
          <GlassCard>
            <LayoutDashboard className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">HostelX</h3>
            <p className="mt-2 text-muted">
              Optimized hostel and facility management with AI-powered room
              allocation, maintenance tracking, visitor logs, and mess services.
            </p>
          </GlassCard>
          <GlassCard>
            <BriefcaseBusiness className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">CareerX</h3>
            <p className="mt-2 text-muted">
              Smart placement and career services platform using AI for job
              matching, interview scheduling, resume optimization, and
              recruitment analytics.
            </p>
          </GlassCard>
          <GlassCard>
            <Wallet className="mb-2 h-6 w-6 text-brand-400" />
            <h3 className="text-2xl font-semibold font-header">AdminX</h3>
            <p className="mt-2 text-muted">
              Central admin and financial platform managing fees, payroll,
              budgeting, procurement, compliance, and HR with AI-assisted fraud
              detection and automation.
            </p>
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
