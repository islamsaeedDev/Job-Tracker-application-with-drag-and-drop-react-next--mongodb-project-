import { Skeleton } from "@/app/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto space-y-6 p-6">
        {/* Page header */}
        <div className="space-y-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>

        {/* Kanban board */}
        <div className="flex gap-4 overflow-x-auto">
          {[1, 2, 3, 4].map((column) => (
            <div
              key={column}
              className="w-75 shrink-0 rounded-lg border bg-white"
            >
              {/* Column header */}
              <div className="flex items-center justify-between border-b p-4">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-7 w-7 rounded-md" />
              </div>

              {/* Jobs */}
              <div className="space-y-3 p-3">
                {[1, 2, 3].map((job) => (
                  <div
                    key={job}
                    className="space-y-3 rounded-lg border bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-7 w-7 rounded-md" />
                    </div>

                    <Skeleton className="h-3 w-24" />

                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-3/4" />

                    <div className="flex gap-2">
                      <Skeleton className="h-5 w-14 rounded-full" />
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </div>

                    <div className="flex justify-between">
                      <Skeleton className="h-8 w-8 rounded-md" />
                      <Skeleton className="h-8 w-8 rounded-md" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
