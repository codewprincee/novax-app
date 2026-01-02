import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { getServerCachedAnalytics, getServerConnectedAccounts } from "@/lib/server-api";
import { SettingsTabs } from "@/components/SettingsTabs";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
    const session = await getSession();

    if (!session?.user) {
        redirect("/login");
    }

    const [connectedAccounts, analytics] = await Promise.all([
        getServerConnectedAccounts(),
        getServerCachedAnalytics(),
    ]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-semibold">Settings</h1>
                <p className="text-muted-foreground text-sm">
                    Manage your account, connections, and preferences
                </p>
            </div>

            {/* Settings Tabs */}
            <SettingsTabs
                user={session.user}
                connectedAccounts={connectedAccounts}
                usageSummary={null}
                lastSynced={analytics?.lastSynced}
            />
        </div>
    );
}
