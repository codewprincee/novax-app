import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function CreateLoading() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Main Editor */}
                <div className="lg:col-span-2 space-y-4">
                    {/* Platform Selection */}
                    <div className="flex gap-2">
                        <Skeleton className="h-10 w-32 rounded-xl" />
                        <Skeleton className="h-10 w-28 rounded-xl" />
                    </div>

                    {/* Editor Card */}
                    <Card>
                        <CardContent className="p-5 space-y-4">
                            <div className="flex gap-2">
                                <Skeleton className="h-8 w-24 rounded-lg" />
                                <Skeleton className="h-8 w-20 rounded-lg" />
                            </div>
                            <Skeleton className="h-[180px] w-full" />
                            <div className="flex items-center justify-between pt-3 border-t">
                                <Skeleton className="h-8 w-8 rounded" />
                                <Skeleton className="h-4 w-12" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    {/* AI Card */}
                    <Card>
                        <CardContent className="p-4 space-y-4">
                            <div className="flex items-center gap-3">
                                <Skeleton className="h-10 w-10 rounded-xl" />
                                <div className="space-y-1">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-3 w-32" />
                                </div>
                            </div>
                            <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>

                    {/* Schedule Card */}
                    <Card>
                        <CardContent className="p-4 space-y-4">
                            <div className="flex items-center gap-3">
                                <Skeleton className="h-10 w-10 rounded-xl" />
                                <div className="space-y-1">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-3 w-28" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Buttons */}
                    <div className="space-y-2">
                        <Skeleton className="h-11 w-full" />
                        <Skeleton className="h-11 w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
