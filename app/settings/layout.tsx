import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function SettingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getSession();

    if (!session?.user) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-background">
            {children}
        </div>
    );
}
