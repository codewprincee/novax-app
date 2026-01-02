import { CreatePageClient } from "@/components/CreatePageClient";
import { PenSquare, AlertCircle } from "lucide-react";
import { getSession } from "@/lib/session";
import { getServerAccountProfiles } from "@/lib/server-api";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function CreatePage() {
    const session = await getSession();
    if (!session.user) redirect("/login");

    const accountProfiles = await getServerAccountProfiles();
    const { hasTwitter, hasLinkedIn, twitterProfile, linkedinProfile } = accountProfiles || {
        hasTwitter: false,
        hasLinkedIn: false,
        twitterProfile: null,
        linkedinProfile: null
    };
    const hasAnyAccount = hasTwitter || hasLinkedIn;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <PenSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Create Post</h1>
                        <p className="text-muted-foreground text-sm">
                            Generate AI content or write manually
                        </p>
                    </div>
                </div>
            </div>

            {!hasAnyAccount ? (
                <div className="flex flex-col items-center justify-center py-20 px-4 border border-dashed rounded-xl bg-muted/20">
                    <div className="h-14 w-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-4">
                        <AlertCircle className="h-7 w-7 text-amber-600" />
                    </div>
                    <h2 className="text-xl font-semibold mb-2">No Accounts Connected</h2>
                    <p className="text-muted-foreground text-center max-w-md mb-6">
                        Connect at least one social media account to start creating and scheduling posts.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/dashboard/settings">Connect Accounts</Link>
                    </Button>
                </div>
            ) : (
                <CreatePageClient
                    hasTwitter={hasTwitter}
                    hasLinkedIn={hasLinkedIn}
                    twitterProfile={twitterProfile}
                    linkedinProfile={linkedinProfile}
                />
            )}
        </div>
    );
}
