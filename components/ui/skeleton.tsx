import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-shimmer rounded-md bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:400%_100%]",
        className
      )}
      {...props}
    />
  )
}

// Card skeleton with header and content
function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border-0 shadow-sm bg-card p-6", className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-12 w-12 rounded-xl" />
      </div>
    </div>
  )
}

// Stat card skeleton
function StatSkeleton() {
  return (
    <div className="rounded-xl border-0 shadow-sm bg-card p-4">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div className="flex-1">
          <Skeleton className="h-3 w-16 mb-2" />
          <Skeleton className="h-5 w-24" />
        </div>
      </div>
    </div>
  )
}

// Chart skeleton
function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border-0 shadow-sm bg-card", className)}>
      <div className="p-6 pb-2">
        <Skeleton className="h-5 w-32 mb-2" />
        <Skeleton className="h-3 w-48" />
      </div>
      <div className="p-6 pt-4">
        <div className="flex items-end justify-between gap-2 h-48">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <Skeleton
                className="w-full max-w-[32px] rounded-t-md"
                style={{ height: `${(i + 3) * 12}%` }}
              />
              <Skeleton className="h-3 w-6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// List item skeleton
function ListItemSkeleton() {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50">
      <Skeleton className="h-2.5 w-2.5 rounded-full mt-1" />
      <div className="flex-1 min-w-0">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
      <div className="flex gap-1.5">
        <Skeleton className="h-7 w-7 rounded-lg" />
        <Skeleton className="h-7 w-7 rounded-lg" />
      </div>
    </div>
  )
}

// Post skeleton for top performing posts
function PostSkeleton() {
  return (
    <div className="p-3 rounded-lg bg-muted/50">
      <div className="flex items-center gap-2 mb-2">
        <Skeleton className="h-3.5 w-3.5 rounded" />
        <Skeleton className="h-3 w-12" />
      </div>
      <Skeleton className="h-4 w-full mb-3" />
      <div className="flex items-center gap-4">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  )
}

// Table row skeleton
function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 border-b">
      <Skeleton className="h-4 w-4 rounded" />
      <Skeleton className="h-4 flex-1" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-8 w-8 rounded" />
    </div>
  )
}

// Full page skeleton for dashboard
function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-4 w-48" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-28" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>

      {/* Engagement Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <StatSkeleton key={i} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <ChartSkeleton className="lg:col-span-2" />
        <div className="rounded-xl border-0 shadow-sm bg-card p-6">
          <Skeleton className="h-5 w-32 mb-2" />
          <Skeleton className="h-3 w-24 mb-4" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <PostSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Activity */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-xl border-0 shadow-sm bg-card">
          <div className="p-6">
            <Skeleton className="h-5 w-32 mb-2" />
            <Skeleton className="h-3 w-48" />
          </div>
          <div className="p-6 pt-0 space-y-3">
            {[...Array(3)].map((_, i) => (
              <ListItemSkeleton key={i} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 rounded-xl border-0 shadow-sm bg-card">
          <div className="p-6">
            <Skeleton className="h-5 w-24 mb-2" />
            <Skeleton className="h-3 w-36" />
          </div>
          <div className="p-6 pt-0 space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                <Skeleton className="h-9 w-9 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-3/4 mb-1" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Analytics page skeleton
function AnalyticsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div>
          <Skeleton className="h-6 w-24 mb-1" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-10 w-[140px]" />
        <Skeleton className="h-10 w-[140px]" />
        <Skeleton className="h-9 w-32 ml-auto" />
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <StatSkeleton key={i} />
        ))}
      </div>

      {/* Growth Chart */}
      <ChartSkeleton className="h-96" />

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <ChartSkeleton className="lg:col-span-2" />
        <div className="rounded-xl border-0 shadow-sm bg-card p-6">
          <Skeleton className="h-5 w-40 mb-2" />
          <Skeleton className="h-3 w-28 mb-4" />
          <Skeleton className="h-[200px] w-full rounded-full" />
        </div>
      </div>
    </div>
  )
}

// Schedule page skeleton
function ScheduleSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <div>
            <Skeleton className="h-6 w-32 mb-1" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-20" />
      </div>

      {/* Posts List */}
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="rounded-xl border-0 shadow-sm bg-card p-4">
            <div className="flex items-start gap-4">
              <Skeleton className="h-2.5 w-2.5 rounded-full mt-2" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2 mb-3" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-8 w-8 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Create post skeleton
function CreatePostSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div>
          <Skeleton className="h-6 w-28 mb-1" />
          <Skeleton className="h-4 w-56" />
        </div>
      </div>

      {/* Mode Selector */}
      <Skeleton className="h-10 w-full" />

      {/* Cards */}
      <div className="space-y-4">
        <div className="rounded-xl border-0 shadow-sm bg-card p-6">
          <Skeleton className="h-5 w-20 mb-4" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-16 rounded-md" />
            <Skeleton className="h-16 rounded-md" />
          </div>
        </div>

        <div className="rounded-xl border-0 shadow-sm bg-card p-6">
          <Skeleton className="h-5 w-28 mb-4" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-16 rounded-md" />
            <Skeleton className="h-16 rounded-md" />
          </div>
        </div>

        <div className="rounded-xl border-0 shadow-sm bg-card p-6">
          <Skeleton className="h-5 w-16 mb-4" />
          <Skeleton className="h-32 w-full" />
        </div>

        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  )
}

export {
  Skeleton,
  CardSkeleton,
  StatSkeleton,
  ChartSkeleton,
  ListItemSkeleton,
  PostSkeleton,
  TableRowSkeleton,
  DashboardSkeleton,
  AnalyticsSkeleton,
  ScheduleSkeleton,
  CreatePostSkeleton
}
