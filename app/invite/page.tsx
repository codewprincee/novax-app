import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { InviteForm } from "@/components/InviteForm";

export const dynamic = "force-dynamic";

export default async function InvitePage() {
    const session = await getSession();

    // If not logged in, redirect to login
    if (!session.user) {
        redirect("/login");
    }

    // If already verified, redirect to dashboard
    if (session.user.inviteVerified) {
        redirect("/dashboard");
    }

    return <InviteForm userEmail={session.user.email} />;
}
