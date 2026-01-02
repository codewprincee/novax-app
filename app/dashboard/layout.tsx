import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { getServerConnectedAccounts } from "@/lib/server-api";
import { Sidebar } from "@/components/Sidebar";
import { OnboardingModal } from "@/components/OnboardingModal";
import { DashboardThemeWrapper } from "@/components/DashboardThemeWrapper";
import { CommandPalette } from "@/components/CommandPalette";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getSession();

    if (!session.user) {
        redirect("/login");
    }

    // Check invite verification
    if (!session.user.inviteVerified) {
        redirect("/invite");
    }

    const { twitter: hasTwitter, linkedin: hasLinkedIn } = await getServerConnectedAccounts();

    // Check if this is a new user (no connected accounts)
    const isNewUser = !hasTwitter && !hasLinkedIn;

    return (
        <DashboardThemeWrapper>
            <div className="min-h-screen bg-background">
                <Sidebar
                    user={{
                        name: session.user.name,
                        email: session.user.email,
                        image: session.user.avatar,
                    }}
                    hasTwitter={hasTwitter}
                    hasLinkedIn={hasLinkedIn}
                />

                {/* Main Content - offset for fixed sidebar */}
                <main className="md:ml-[60px] lg:ml-60 min-h-screen pt-14 md:pt-0">
                    <div className="p-4 md:p-6 lg:p-8 pb-16">
                        <div className="mx-auto">
                            {children}
                        </div>
                    </div>
                </main>

                {/* Command Palette */}
                <CommandPalette />

                {/* Onboarding Modal for new users */}
                <OnboardingModal
                    isNewUser={isNewUser}
                    hasTwitter={hasTwitter}
                    hasLinkedIn={hasLinkedIn}
                    userId={session.user.id}
                />
            </div>
        </DashboardThemeWrapper>
    );
}
