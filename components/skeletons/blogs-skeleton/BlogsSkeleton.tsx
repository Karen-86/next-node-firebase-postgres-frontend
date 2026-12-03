import { Skeleton } from "@/components/ui/skeleton"

export function BlogsPanelSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <span className="absolute top-[50%] left-[50%] translate-x-[-50%] text-xs text-blue-500">
        client loading (blog)...
      </span>
      <Skeleton className="min-h-14 w-full rounded-md" />
      <Skeleton className="min-h-14 w-full rounded-md" />
      <Skeleton className="min-h-14 w-full rounded-md" />
      <Skeleton className="min-h-14 w-full rounded-md" />
      <Skeleton className="min-h-14 w-full rounded-md" />
    </div>
  )
}

export function BlogFormSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <span className="absolute top-[50%] left-[50%] translate-x-[-50%] text-xs text-blue-500">
        client loading (blog)...
      </span>
      <Skeleton className="mb-6 min-h-10 w-full rounded-md" />
      <Skeleton className="mb-6 min-h-10 w-full rounded-md" />
      <Skeleton className="min-h-80 w-full rounded-md" />
    </div>
  )
}
