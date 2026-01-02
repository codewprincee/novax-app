import { Metadata } from "next";
import { AISettingsClient } from "@/components/AISettingsClient";

export const metadata: Metadata = {
    title: "AI Settings | NovaX",
    description: "Customize AI content generation with your brand voice",
};

export default function AISettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">AI Settings</h1>
                <p className="text-muted-foreground">
                    Train the AI to write in your unique style and brand voice
                </p>
            </div>
            <AISettingsClient />
        </div>
    );
}
