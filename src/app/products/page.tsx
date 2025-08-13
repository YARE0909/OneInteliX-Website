// app/products/page.tsx
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import {
  LayoutDashboard,
  Network,
  Shield,
  Users,
  BriefcaseBusiness,
  GraduationCap,
  UserRoundCheck,
  MessageSquare,
  BarChart3,
  CalendarCheck2,
  Wallet,
  BookOpen,
  ArrowRightLeft,
} from "lucide-react";

const products = [
  {
    icon: LayoutDashboard,
    name: "Management Hub",
    blurb:
      "Central console for real-time visibility, cross-suite analytics, workflow orchestration, role-based access, and automated policy enforcement.",
    connects:
      "Keeps all suites connected; synchronizes data, applies policies, and routes tasks seamlessly between teams.",
  },
  {
    icon: BriefcaseBusiness,
    name: "Career Suite",
    blurb:
      "End-to-end placement and recruiter collaboration managed by your career services team — including drives, interview logistics, alumni engagement, and mentorship.",
    connects:
      "Shares student readiness signals with Student Life and Mentorship; pushes placement results to Analytics; schedules interviews via Operations.",
  },
  {
    icon: GraduationCap,
    name: "Student Life Suite",
    blurb:
      "Student profiles, lifecycle tracking, attendance follow-ups, wellbeing support, and academic records with participation analytics.",
    connects:
      "Feeds progress indicators to Analytics; sends automated nudges via Communication; informs Career matching and Mentorship planning.",
  },
  {
    icon: UserRoundCheck,
    name: "Faculty & Mentorship Suite",
    blurb:
      "Faculty profiles, class scheduling, teaching resources, performance tracking, mentorship assignments, and feedback management.",
    connects:
      "Mentorship sessions enrich Student Life records; risk cases escalate through Communication; results appear in Analytics.",
  },
  {
    icon: MessageSquare,
    name: "Communication Suite",
    blurb:
      "Multi-channel notifications, alerts, messaging, AI FAQs, ticketing, and escalation — embedded into every suite.",
    connects:
      "Listens for events from all suites to deliver targeted messages; archives for Compliance; surfaces in the Hub.",
  },
  {
    icon: BarChart3,
    name: "Analytics & Insights Suite",
    blurb:
      "Cross-suite dashboards, KPI tracking, trend analysis, and tailored insights for leadership and stakeholders.",
    connects:
      "Consumes normalized data from every suite; shares insights and alerts back with the Hub and Communication.",
  },
  {
    icon: CalendarCheck2,
    name: "Operations Suite",
    blurb:
      "Room/resource booking, events and interview scheduling, online exams, and anti-malpractice controls.",
    connects:
      "Coordinates interviews for Career; allocates rooms for Student Life; logs exam results to Compliance and Analytics.",
  },
  {
    icon: Shield,
    name: "Compliance & Security Suite",
    blurb:
      "Institution-wide data privacy, access control, audit logging, secure communication, and regulatory alignment.",
    connects:
      "Applies consistent policy-as-code across suites; centralizes consent, retention, and access reviews in the Hub.",
  },
  {
    icon: Wallet,
    name: "Financial Suite",
    blurb:
      "Fee collections, scholarships and aid, reimbursements, and transparent financial reporting.",
    connects:
      "Uses verified student records from Student Life; sends disbursement updates to Communication; rolls data into Analytics.",
  },
  {
    icon: BookOpen,
    name: "Learning & Extracurricular Suite",
    blurb:
      "Library resources, campus events, clubs, competitions, research projects, and grant administration.",
    connects:
      "Shares student participation and achievements with Analytics and Career; schedules via Operations.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Section
        kicker="Products"
        title="Explore the OneInteliX Ecosystem"
        subtitle="One core Management Hub with nine integrated suites—adopt incrementally or deploy end‑to‑end."
      >
        <GlassCard>
          <div className="flex items-start gap-3">
            <Network className="mt-1 h-6 w-6 text-brand-400 shrink-0" />
            <div>
              <h3 className="text-2xl font-semibold font-header">How the ecosystem works</h3>
              <p className="mt-1 text-muted">
                The Management Hub is the central nerve center, standardizing
                data, enforcing policies, and orchestrating workflows across
                all suites. Each suite is a single, feature-rich product for
                its operational area, exchanging events and metrics via the
                Hub. Analytics produces insights, Communication delivers
                messages, Compliance enforces governance, and Operations keeps
                everything on schedule.
              </p>
            </div>
          </div>
        </GlassCard>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {products.map((p) => (
            <GlassCard key={p.name}>
              <div className="flex items-start gap-3">
                <p.icon className="mt-1 h-7 w-7 text-brand-400 shrink-0" />
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold font-header">{p.name}</h3>
                  <p className="mt-1 text-muted">{p.blurb}</p>
                  <div className="mt-3 pt-3 border-t border-muted/30 flex items-start gap-2">
                    <ArrowRightLeft className="h-4 w-4 text-brand-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-muted">{p.connects}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>
    </>
  );
}
