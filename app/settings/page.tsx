import { redirect } from "next/navigation";

export default function SettingsPage() {
    // Redirect to profile section by default
    redirect("/settings/profile");
}
