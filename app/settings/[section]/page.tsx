import { getSession } from "@/lib/session";
import { redirect, notFound } from "next/navigation";
import { getServerConnectedAccounts } from "@/lib/server-api";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { ProfileSection } from "@/components/settings/sections/ProfileSection";
import { PreferencesSection } from "@/components/settings/sections/PreferencesSection";
import { NotificationsSection } from "@/components/settings/sections/NotificationsSection";
import { BillingSection } from "@/components/settings/sections/BillingSection";
import { ConnectionsSection } from "@/components/settings/sections/ConnectionsSection";
import { AISection } from "@/components/settings/sections/AISection";
import { AutomationSection } from "@/components/settings/sections/AutomationSection";
import { SecuritySection } from "@/components/settings/sections/SecuritySection";
import { ShortcutsSection } from "@/components/settings/sections/ShortcutsSection";
import { DangerZoneSection } from "@/components/settings/sections/DangerZoneSection";

export const dynamic = "force-dynamic";

const VALID_SECTIONS = [
    "profile",
    "preferences",
    "notifications",
    "billing",
    "connections",
    "ai",
    "automation",
    "security",
    "shortcuts",
    "danger",
];

interface PageProps {
    params: Promise<{ section: string }>;
}

export default async function SettingsSectionPage({ params }: PageProps) {
    const { section } = await params;

    if (!VALID_SECTIONS.includes(section)) {
        notFound();
    }

    const session = await getSession();
    if (!session?.user) {
        redirect("/login");
    }

    // After the redirect check, user is guaranteed to exist
    const user = session.user;

    const connectedAccounts = await getServerConnectedAccounts();

    const renderSection = () => {
        switch (section) {
            case "profile":
                return <ProfileSection user={user} />;
            case "preferences":
                return <PreferencesSection />;
            case "notifications":
                return <NotificationsSection />;
            case "billing":
                return <BillingSection user={user} />;
            case "connections":
                return <ConnectionsSection connectedAccounts={connectedAccounts} />;
            case "ai":
                return <AISection />;
            case "automation":
                return <AutomationSection />;
            case "security":
                return <SecuritySection />;
            case "shortcuts":
                return <ShortcutsSection />;
            case "danger":
                return <DangerZoneSection user={user} />;
            default:
                return <ProfileSection user={user} />;
        }
    };

    return (
        <SettingsLayout
            activeSection={section}
            user={{
                name: user.name,
                email: user.email,
                image: user.avatar,
            }}
        >
            {renderSection()}
        </SettingsLayout>
    );
}
