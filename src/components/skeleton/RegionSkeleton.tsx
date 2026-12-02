import { ITEMS_PER_PAGE } from "@/constants";

import { Skeleton } from "../ui/skeleton";

const RegionCardSkeleton = () => {
  return (
    <div className="border-border bg-card flex flex-col justify-between rounded-xl border p-6">
      <div>
        {/* Country badge */}
        <div className="mb-4 flex items-center gap-2">
          <Skeleton className="h-5 w-7 rounded-sm" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Region title */}
        <div className="mb-4 flex items-center gap-2.5">
          <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
          <Skeleton className="h-6 w-32" />
        </div>

        {/* Account */}
        <div className="mb-3 flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-6 w-20" />
        </div>

        {/* Labels */}
        <div className="mb-6 flex flex-wrap items-center gap-1.5">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>

      {/* Footer */}
      <div className="border-border/50 mt-2 flex items-center justify-between border-t pt-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-5 w-5" />
      </div>
    </div>
  );
};

const RegionSkeleton = () => {
  return (
    <section className="bg-surface-container-lowest min-h-screen py-10 sm:py-16">
      <div className="section-container">
        {/* Header */}
        <div className="border-border mb-8 flex flex-col gap-6 border-b pb-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 shrink-0 rounded-2xl" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-40 sm:h-9 sm:w-48" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>

          {/* Search bar */}
          <div className="flex justify-start md:justify-end">
            <Skeleton className="h-12 w-full max-w-md" />
          </div>
        </div>

        {/* Regions grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
            <RegionCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RegionSkeleton;
