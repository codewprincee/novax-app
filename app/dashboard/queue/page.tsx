import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { getServerQueueSettings, getServerQueuedPosts } from "@/lib/server-api";
import { QueueClient } from "@/components/QueueClient";
import { ListOrdered } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function QueuePage() {
    const session = await getSession();
    if (!session?.user) redirect("/login");

    const [settings, posts] = await Promise.all([
        getServerQueueSettings(),
        getServerQueuedPosts(),
    ]);

    // Transform settings for the client component
    const clientSettings = settings ? {
        enabled: settings.enabled,
        timezone: settings.timezone,
        slots: settings.slots || [],
    } : null;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ListOrdered className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Content Queue</h1>
                    <p className="text-muted-foreground text-sm">
                        Automatically post content at your scheduled time slots
                    </p>
                </div>
            </div>

            <QueueClient initialSettings={clientSettings} initialPosts={posts || []} />
        </div>
    );
}
