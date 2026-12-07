import { requireClient } from "@/lib/auth/roles";
import prisma from "@/lib/db/prisma";
import Link from "next/link";
import {
  FolderKanban,
  CheckSquare,
  PackageCheck,
  BarChart3,
  HelpCircle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  PhoneCall,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function ClientDashboardPage() {
  const { user, dbUser, business } = await requireClient();
  const isDemo = Boolean(business.isDemoWorkspace);

  // Fetch active project (filter to client-visible tasks only)
  const activeProject = await prisma.project.findFirst({
    where: { businessId: business.id },
    include: {
      tasks: { where: { isClientVisible: true } },
      deliverables: { include: { approvals: true } },
      milestones: { orderBy: { order: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });

  // Fetch growth roadmap stages from database
  const roadmap = await prisma.roadmap.findFirst({
    where: { businessId: business.id },
    include: {
      stages: { orderBy: { order: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });

  // Calculate real metrics
  const totalTasks = activeProject?.tasks.length || 0;
  const completedTasks = activeProject?.tasks.filter((t) => t.status === "COMPLETED").length || 0;
  const pendingApprovals = activeProject?.deliverables.filter((d) => d.status === "PENDING_APPROVAL") || [];
  const projectProgress = activeProject?.progress || 0;

  // Latest Report
  const latestReport = await prisma.report.findFirst({
    where: { businessId: business.id },
    orderBy: { createdAt: "desc" },
  });

  const nextPendingDeliverable = pendingApprovals[0];
  const phone = process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+91 98765 43210";

  const growthJourneyStages =
    roadmap?.stages && roadmap.stages.length > 0
      ? roadmap.stages.map((st) => ({
          name: st.title,
          status:
            st.status === "COMPLETED"
              ? "COMPLETED"
              : st.status === "IN_PROGRESS"
              ? "CURRENT"
              : st.status === "AVAILABLE"
              ? "AVAILABLE"
              : "UPCOMING",
        }))
      : [
          { name: "Digital Foundation", status: "COMPLETED" },
          { name: "Website & Brand Assets", status: "COMPLETED" },
          { name: "Search Visibility & Maps", status: "CURRENT" },
          { name: "Customer Growth Funnel", status: "UPCOMING" },
          { name: "National Expansion", status: "UPCOMING" },
          { name: "Global Reach & Scale", status: "UPCOMING" },
        ];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold mb-2 ${
              isDemo
                ? "bg-amber-50 border-amber-200 text-amber-800"
                : "bg-blue-50 border-blue-200 text-blue-700"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isDemo ? "DEMO CLIENT WORKSPACE" : "ACTIVE CLIENT PORTAL"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {business.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isDemo ? "Category:" : "Owner:"}{" "}
            <span className="font-semibold text-slate-700">
              {isDemo ? business.category : dbUser.name}
            </span>{" "}
            • Location:{" "}
            <span className="font-medium text-slate-700">{business.city}, {business.state}</span>
          </p>
          {business.linkedin && (
            <div className="mt-2">
              <a
                href={business.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Professional Profile (LinkedIn)
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isDemo ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Status: {business.customerStatus} (Illustrative Demo)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Stage: {business.growthStage.replace("_", " ")}
            </span>
          )}
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isDemo ? "Illustrative Progress" : "Project Progress"}</span>
            <FolderKanban className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{projectProgress}%</div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full transition-all" style={{ width: `${projectProgress}%` }} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isDemo ? "Demo Approvals" : "Pending Approvals"}</span>
            <PackageCheck className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-3xl font-extrabold text-amber-600">{pendingApprovals.length}</div>
          <p className="text-[11px] text-slate-400">
            {isDemo ? "Illustrative deliverables awaiting review" : "Deliverables awaiting your review"}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isDemo ? "Demo Tasks Progress" : "Tasks Progress"}</span>
            <CheckSquare className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">
            {completedTasks} <span className="text-base text-slate-400 font-normal">/ {totalTasks}</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {totalTasks - completedTasks} remaining {isDemo ? "(illustrative)" : "in phase"}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Readiness Score</span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">
            {business.digitalReadinessScore} <span className="text-base text-slate-400 font-normal">/ 100</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {isDemo ? "Illustrative benchmark score" : "Benchmark score"}
          </p>
        </div>
      </div>

      {/* Next Action Callout Banner if Pending Approval */}
      {nextPendingDeliverable && (
        <div className="rounded-2xl border-2 border-amber-400 bg-amber-50/70 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-block bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Next Action Required
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Approve: {nextPendingDeliverable.name}
            </h3>
            <p className="text-xs text-slate-600">
              {nextPendingDeliverable.description || "Review this deliverable to advance project milestones."}
            </p>
          </div>
          <Link href="/client/deliverables">
            <Button variant="brand" className="bg-amber-600 hover:bg-amber-700">
              Review Deliverable
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>
      )}

      {/* Growth Journey & Active Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Active Project & Milestones */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-slate-900 text-base">
                  {activeProject?.name || "Active Growth Project"}
                </h3>
                {isDemo && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 uppercase">
                    Illustrative Project
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                {isDemo
                  ? "Simulated phased delivery & milestone progress"
                  : "Phased delivery & milestone progress"}
              </p>
            </div>
            <Link href="/client/projects" className="text-xs font-semibold text-blue-600 hover:underline shrink-0">
              View full project →
            </Link>
          </div>

          <div className="space-y-3">
            {activeProject?.milestones?.map((m: any) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs"
              >
                <div className="flex items-center gap-3">
                  {m.status === "COMPLETED" ? (
                    <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">
                      ✓
                    </div>
                  ) : m.status === "IN_PROGRESS" ? (
                    <div className="h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 animate-pulse">
                      ●
                    </div>
                  ) : (
                    <div className="h-6 w-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-xs shrink-0">
                      ○
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{m.title}</div>
                    <div className="text-slate-500 text-[11px]">{m.description}</div>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    m.status === "COMPLETED"
                      ? "bg-emerald-100 text-emerald-800"
                      : m.status === "IN_PROGRESS"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {m.status.replace("_", " ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Growth Journey Stages */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-slate-900 text-base">Growth Journey</h3>
              {isDemo && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 uppercase">
                  Illustrative Roadmap
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              {isDemo ? "Simulated long-term roadmap trajectory" : "Long-term roadmap trajectory"}
            </p>
          </div>

          <div className="space-y-3">
            {growthJourneyStages.map((st) => (
              <div
                key={st.name}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  {st.status === "COMPLETED" ? (
                    <span className="text-emerald-600 font-bold">✓</span>
                  ) : st.status === "CURRENT" ? (
                    <span className="text-blue-600 font-bold animate-pulse">●</span>
                  ) : (
                    <span className="text-slate-400">○</span>
                  )}
                  <span
                    className={`font-medium ${
                      st.status === "CURRENT" ? "text-blue-700 font-bold" : "text-slate-700"
                    }`}
                  >
                    {st.name}
                  </span>
                </div>
                <span
                  className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    st.status === "COMPLETED"
                      ? "bg-emerald-100 text-emerald-800"
                      : st.status === "CURRENT"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {st.status}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Help Link */}
          <div className="pt-2 border-t border-slate-100">
            <Link
              href="/client/support"
              className="flex items-center justify-between p-3 rounded-xl bg-blue-50 text-blue-900 hover:bg-blue-100 transition text-xs font-semibold"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span>Need assistance? Contact support</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
