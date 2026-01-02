import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { getServerScheduledPosts } from "@/lib/server-api";
import { CalendarClient } from "@/components/CalendarClient";
import { CalendarDays, Clock, CheckCircle2, AlertTriangle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
    const session = await getSession();
    if (!session.user) redirect("/login");

    const posts = await getServerScheduledPosts() || [];

    // Transform posts to the expected format for CalendarClient
    const formattedPosts = posts.map((post: any) => ({
        id: post._id || post.id,
        content: post.content,
        platforms: post.platforms,
        status: post.status,
        scheduledAt: post.scheduledFor || post.scheduledAt || null,
        createdAt: post.createdAt || null,
        publishedAt: post.publishedAt || null,
    }));

    // Calculate stats
    const scheduledCount = formattedPosts.filter((p: any) => p.status === "SCHEDULED").length;
    const publishedCount = formattedPosts.filter((p: any) => p.status === "PUBLISHED").length;
    const failedCount = formattedPosts.filter((p: any) => p.status === "FAILED").length;

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-amber-500/5 border border-border/50 p-6">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
                            <CalendarDays className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Content Calendar</h1>
                            <p className="text-muted-foreground mt-1">
                                Visual overview of your content schedule • Drag to reschedule
                            </p>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 shadow-sm">
                            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Clock className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                                <p className="text-lg font-bold">{scheduledCount}</p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Scheduled</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 shadow-sm">
                            <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                            </div>
                            <div>
                                <p className="text-lg font-bold">{publishedCount}</p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Published</p>
                            </div>
                        </div>
                        {failedCount > 0 && (
                            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background/80 backdrop-blur-sm border border-red-200 dark:border-red-900/50 shadow-sm">
                                <div className="h-8 w-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                                    <AlertTriangle className="h-4 w-4 text-red-500" />
                                </div>
                                <div>
                                    <p className="text-lg font-bold text-red-500">{failedCount}</p>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Failed</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <CalendarClient initialPosts={formattedPosts} />
        </div>
    );
}
