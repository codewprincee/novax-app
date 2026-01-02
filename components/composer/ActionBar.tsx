"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {
    Calendar,
    Clock,
    Send,
    ChevronDown,
    Zap,
    Loader2,
    Bookmark,
    Sparkles,
} from "lucide-react";

interface BestTime {
    day: string;
    hour: number;
    score: number;
}

interface ActionBarProps {
    scheduleDate: string;
    scheduleTime: string;
    onSetScheduleDate: (date: string) => void;
    onSetScheduleTime: (time: string) => void;
    bestTimes: BestTime[];
    onApplyBestTime: (day: string, hour: number) => void;
    onSaveDraft: () => void;
    onPublish: (publishNow: boolean) => void;
    isLoading: boolean;
    hasContent: boolean;
}

export function ActionBar({
    scheduleDate,
    scheduleTime,
    onSetScheduleDate,
    onSetScheduleTime,
    bestTimes,
    onApplyBestTime,
    onSaveDraft,
    onPublish,
    isLoading,
    hasContent,
}: ActionBarProps) {
    const [isScheduleOpen, setIsScheduleOpen] = useState(false);

    const hasSchedule = scheduleDate && scheduleTime;

    const formatSchedulePreview = () => {
        if (!hasSchedule) return null;
        const date = new Date(`${scheduleDate}T${scheduleTime}`);
        return date.toLocaleString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const formatHour = (hour: number) => {
        const h = hour % 12 || 12;
        const ampm = hour < 12 ? "AM" : "PM";
        return `${h}:00 ${ampm}`;
    };

    return (
        <div className="py-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Left Side: Schedule Options */}
                <div className="flex items-center gap-2">
                    {/* Schedule Picker */}
                    <Popover open={isScheduleOpen} onOpenChange={setIsScheduleOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                className={cn(
                                    "gap-2",
                                    hasSchedule && "border-primary/50 bg-primary/5"
                                )}
                            >
                                <Calendar className="h-4 w-4" />
                                {hasSchedule ? formatSchedulePreview() : "Schedule"}
                                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 p-4" align="start">
                            <div className="space-y-4">
                                <h4 className="font-medium text-sm">Schedule Post</h4>

                                {/* Date & Time Inputs */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <label className="text-xs text-muted-foreground">Date</label>
                                        <Input
                                            type="date"
                                            value={scheduleDate}
                                            onChange={(e) => onSetScheduleDate(e.target.value)}
                                            min={new Date().toISOString().split("T")[0]}
                                            className="h-9"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs text-muted-foreground">Time</label>
                                        <Input
                                            type="time"
                                            value={scheduleTime}
                                            onChange={(e) => onSetScheduleTime(e.target.value)}
                                            className="h-9"
                                        />
                                    </div>
                                </div>

                                {/* Best Times */}
                                {bestTimes.length > 0 && (
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-1.5">
                                            <Sparkles className="h-3.5 w-3.5 text-primary" />
                                            <span className="text-xs font-medium">Best times to post</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {bestTimes.slice(0, 4).map((time, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => {
                                                        onApplyBestTime(time.day, time.hour);
                                                        setIsScheduleOpen(false);
                                                    }}
                                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                                                >
                                                    <Zap className="h-3 w-3" />
                                                    {time.day.slice(0, 3)} {formatHour(time.hour)}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Clear Schedule */}
                                {hasSchedule && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="w-full text-muted-foreground"
                                        onClick={() => {
                                            onSetScheduleDate("");
                                            onSetScheduleTime("");
                                        }}
                                    >
                                        Clear schedule
                                    </Button>
                                )}
                            </div>
                        </PopoverContent>
                    </Popover>

                    {/* Save Draft */}
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={onSaveDraft}
                                    disabled={!hasContent}
                                    className="text-muted-foreground hover:text-foreground"
                                >
                                    <Bookmark className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Save as draft (⌘S)</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>

                {/* Right Side: Publish Buttons */}
                <div className="flex items-center gap-2">
                    {/* Schedule/Publish Button */}
                    {hasSchedule ? (
                        <Button
                            onClick={() => onPublish(false)}
                            disabled={isLoading || !hasContent}
                            className="flex-1 sm:flex-none gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                        >
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Clock className="h-4 w-4" />
                            )}
                            Schedule Post
                        </Button>
                    ) : (
                        <Button
                            onClick={() => onPublish(true)}
                            disabled={isLoading || !hasContent}
                            className="flex-1 sm:flex-none gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                        >
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="h-4 w-4" />
                            )}
                            Post Now
                        </Button>
                    )}

                    {/* Secondary Button */}
                    {hasSchedule ? (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => onPublish(true)}
                                        disabled={isLoading || !hasContent}
                                    >
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Post immediately instead</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    ) : (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => setIsScheduleOpen(true)}
                                        disabled={!hasContent}
                                    >
                                        <Clock className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Schedule for later</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )}
                </div>
            </div>

            {/* Keyboard Shortcut Hint */}
            <div className="mt-2 text-center">
                <span className="text-xs text-muted-foreground">
                    Press <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[10px]">⌘</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[10px]">Enter</kbd> to post
                </span>
            </div>
        </div>
    );
}
