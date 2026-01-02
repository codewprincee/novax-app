import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import {
    getServerPostCounts,
    getServerUpcomingPosts,
    getServerFailedPosts,
    getServerTodayPostsCount,
    getServerWeekPostsCount,
    getServerMonthlyPostCount,
    getServerCurrentStreak,
    getServerConnectedAccounts,
} from "@/lib/server-api";

// Dashboard Components
import { DashboardHeader } from "@/components/DashboardHeader";
import { ContentPipeline } from "@/components/ContentPipeline";
import { NextUpSection } from "@/components/NextUpSection";
import { NeedsAttention } from "@/components/NeedsAttention";
import { MotivationSection } from "@/components/MotivationSection";
import { QuickInspiration } from "@/components/QuickInspiration";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
    const session = await getSession();

    if (!session.user) {
        redirect("/login");
    }

    const { twitter: hasTwitter, linkedin: hasLinkedIn } = await getServerConnectedAccounts();

    // Fetch all dashboard data in parallel
    const [
        countsData,
        upcomingPosts,
        failedPosts,
        todayCount,
        weekCount,
        monthlyPosts,
        streak,
    ] = await Promise.all([
        getServerPostCounts(),
        getServerUpcomingPosts(3),
        getServerFailedPosts(5),
        getServerTodayPostsCount(),
        getServerWeekPostsCount(),
        getServerMonthlyPostCount(),
        getServerCurrentStreak(),
    ]);

    const counts = countsData || { drafts: 0, scheduled: 0, published: 0, failed: 0 };

    const firstName = session.user.name?.split(" ")[0] || "there";
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header with Create Post Button */}
            <DashboardHeader
                firstName={firstName}
                greeting={greeting}
                streak={streak}
                hasTwitter={hasTwitter}
                hasLinkedIn={hasLinkedIn}
            />

            {/* Content Pipeline */}
            <ContentPipeline
                draftsCount={counts.drafts}
                todayCount={todayCount}
                weekCount={weekCount}
            />

            {/* Two Column: Next Up + Needs Attention */}
            <div className="grid gap-6 lg:grid-cols-2">
                <NextUpSection posts={upcomingPosts as any} />
                <NeedsAttention failedPosts={failedPosts as any} />
            </div>

            {/* Quick Inspiration */}
            <QuickInspiration />

            {/* Motivation Section */}
            <MotivationSection
                streak={streak}
                monthlyPosts={monthlyPosts}
                monthlyGoal={30}
            />
        </div>
    );
}
