import KanbanBoard from "@/app/components/dashboard/Kaban-board";
import { getSession } from "@/app/lib/auth/auth";
import connectDB from "@/app/lib/db";
import { Board } from "@/app/lib/models";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Loading from "../loading";
import { BriefcaseBusiness, Sparkles } from "lucide-react";

async function getBoard(uerId: string) {
  const board = await Board.findOne({
    userId: uerId,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  return JSON.parse(JSON.stringify(board));
}

async function DashboardPage() {
  const session = await getSession();

  if (!session?.user) {
    console.warn("No session found, redirecting to sign-in");
    return redirect("/sign-in");
  }

  await connectDB();

  const board = await getBoard(session.user.id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50/70 via-gray-50/40 to-white text-slate-900 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200/80">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200/60 text-cyan-700 text-xs font-semibold mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Job Application Pipeline</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 flex items-center gap-3">
              <BriefcaseBusiness className="h-8 w-8 text-cyan-600" />
              {board?.name || "Job Hunt"} Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Track, organize, and streamline your job search applications
              effortlessly.
            </p>
          </div>
        </div>

        {/* Kanban Board Component */}
        <KanbanBoard board={board} userId={session.user.id} />
      </div>
    </div>
  );
}

export default async function Dashboard() {
  return (
    <Suspense fallback={<Loading />}>
      <DashboardPage />
    </Suspense>
  );
}
