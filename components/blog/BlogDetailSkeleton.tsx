import { Skeleton } from "@/components/ui/skeleton";

export default function BlogDetailSkeleton() {
  return (
    <div className="space-y-8 animate-fadeIn">
      <Skeleton className="h-9 w-24 rounded-lg" />

      <div className="space-y-4">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-24 rounded-md" />
        </div>

        <div className="space-y-2">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-4/5" />
        </div>

        <div className="flex items-center justify-between border-y border-border py-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-16 rounded-md" />
          </div>
        </div>
      </div>

      <Skeleton className="aspect-video w-full rounded-2xl" />

      <div className="space-y-4 pt-4">
        {
          Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-5 w-full" />
          ))
        }
      </div>
    </div>
  );
}
