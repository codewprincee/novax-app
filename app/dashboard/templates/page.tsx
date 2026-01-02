import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { getServerTemplates } from "@/lib/server-api";
import { TemplatesClient } from "@/components/TemplatesClient";
import { FileText } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
    const session = await getSession();
    if (!session?.user) redirect("/login");

    const templates = await getServerTemplates();

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Post Templates</h1>
                    <p className="text-muted-foreground text-sm">
                        Save and reuse content templates with placeholders
                    </p>
                </div>
            </div>

            <TemplatesClient initialTemplates={templates || []} />
        </div>
    );
}
