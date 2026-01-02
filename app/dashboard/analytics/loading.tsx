import { Loader2 } from "lucide-react";

export default function AnalyticsLoading() {
    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-slate-500">Loading analytics...</p>
            </div>
        </div>
    );
}
