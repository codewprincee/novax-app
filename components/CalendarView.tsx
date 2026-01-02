"use client";

import { useState } from "react";
import {
    format,
    isSameDay,
    parseISO,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    startOfWeek,
    endOfWeek,
    addMonths,
    subMonths,
    isToday,
    addWeeks,
    subWeeks,
    setHours,
    setMinutes,
    isBefore,
} from "date-fns";
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    useSensor,
    useSensors,
    PointerSensor,
    TouchSensor,
    KeyboardSensor,
    useDroppable,
    useDraggable,
} from "@dnd-kit/core";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Twitter,
    Linkedin,
    ChevronLeft,
    ChevronRight,
    Calendar,
    Clock,
    Check,
    AlertCircle,
    Plus,
    GripVertical,
    CalendarDays,
    CalendarRange,
    MoreHorizontal,
    Edit3,
    Trash2,
    Eye,
    Sparkles,
    ArrowRight,
    Zap,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

interface Post {
    id: string;
    content: {
        twitter?: string | string[];
        linkedin?: string;
    };
    platforms: string[];
    status: string;
    scheduledAt: string | null;
    createdAt: string | null;
    publishedAt: string | null;
}

interface CalendarViewProps {
    posts: Post[];
    onReschedule?: (postId: string, newDate: Date) => Promise<void>;
}

// Draggable Post Component - Compact version for calendar cells
function DraggablePostCompact({ post }: { post: Post }) {
    const { attributes, listeners, setNodeRef, transform, isDragging } =
        useDraggable({
            id: post.id,
            data: { post },
            disabled: post.status !== "SCHEDULED",
        });

    const style = transform
        ? {
              transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
              zIndex: 1000,
          }
        : undefined;

    const statusConfig = {
        SCHEDULED: {
            bg: "bg-gradient-to-r from-primary/20 to-primary/10",
            text: "text-primary",
            border: "border-primary/30",
            dot: "bg-primary",
        },
        PUBLISHED: {
            bg: "bg-gradient-to-r from-green-500/20 to-green-500/10",
            text: "text-green-600 dark:text-green-400",
            border: "border-green-500/30",
            dot: "bg-green-500",
        },
        FAILED: {
            bg: "bg-gradient-to-r from-red-500/20 to-red-500/10",
            text: "text-red-600 dark:text-red-400",
            border: "border-red-500/30",
            dot: "bg-red-500",
        },
    };

    const config = statusConfig[post.status as keyof typeof statusConfig] || statusConfig.SCHEDULED;

    return (
        <TooltipProvider>
            <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                    <div
                        ref={setNodeRef}
                        style={style}
                        {...attributes}
                        {...listeners}
                        className={cn(
                            "text-[10px] px-2 py-1 rounded-lg truncate transition-all border backdrop-blur-sm",
                            config.bg,
                            config.text,
                            config.border,
                            post.status === "SCHEDULED" && "cursor-grab active:cursor-grabbing hover:shadow-md",
                            isDragging && "opacity-50 shadow-xl scale-105 ring-2 ring-primary/50"
                        )}
                    >
                        <div className="flex items-center gap-1.5">
                            <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", config.dot)} />
                            {post.scheduledAt && (
                                <span className="font-semibold">
                                    {format(parseISO(post.scheduledAt), "HH:mm")}
                                </span>
                            )}
                            <div className="flex gap-0.5 ml-auto">
                                {post.platforms.includes("twitter") && (
                                    <Twitter className="h-2.5 w-2.5 opacity-70" />
                                )}
                                {post.platforms.includes("linkedin") && (
                                    <Linkedin className="h-2.5 w-2.5 opacity-70" />
                                )}
                            </div>
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent side="right" className="max-w-[220px] p-3">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            {post.platforms.includes("twitter") && (
                                <div className="h-5 w-5 rounded bg-[#1DA1F2]/10 flex items-center justify-center">
                                    <Twitter className="h-3 w-3 text-[#1DA1F2]" />
                                </div>
                            )}
                            {post.platforms.includes("linkedin") && (
                                <div className="h-5 w-5 rounded bg-[#0A66C2]/10 flex items-center justify-center">
                                    <Linkedin className="h-3 w-3 text-[#0A66C2]" />
                                </div>
                            )}
                            {post.scheduledAt && (
                                <span className="text-[10px] text-muted-foreground ml-auto">
                                    {format(parseISO(post.scheduledAt), "h:mm a")}
                                </span>
                            )}
                        </div>
                        <p className="text-xs leading-relaxed">
                            {post.content.twitter
                                ? Array.isArray(post.content.twitter)
                                    ? post.content.twitter[0]
                                    : post.content.twitter
                                : post.content.linkedin || "No content"}
                        </p>
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

// Detailed Post Card for sidebar
function PostCard({ post }: { post: Post }) {
    const { attributes, listeners, setNodeRef, transform, isDragging } =
        useDraggable({
            id: `sidebar-${post.id}`,
            data: { post },
            disabled: post.status !== "SCHEDULED",
        });

    const style = transform
        ? {
              transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
              zIndex: 1000,
          }
        : undefined;

    const getPostPreview = (post: Post) => {
        if (post.content.twitter) {
            const text = Array.isArray(post.content.twitter)
                ? post.content.twitter[0]
                : post.content.twitter;
            return text.length > 120 ? text.substring(0, 120) + "..." : text;
        }
        if (post.content.linkedin) {
            return post.content.linkedin.length > 120
                ? post.content.linkedin.substring(0, 120) + "..."
                : post.content.linkedin;
        }
        return "No content";
    };

    const statusConfig = {
        SCHEDULED: {
            icon: Clock,
            label: "Scheduled",
            className: "bg-primary/10 text-primary border-primary/20",
        },
        PUBLISHED: {
            icon: Check,
            label: "Published",
            className: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
        },
        FAILED: {
            icon: AlertCircle,
            label: "Failed",
            className: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
        },
    };

    const config = statusConfig[post.status as keyof typeof statusConfig] || statusConfig.SCHEDULED;
    const StatusIcon = config.icon;

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                "p-4 rounded-xl border border-border/50 bg-gradient-to-b from-card to-card/50 transition-all group relative overflow-hidden",
                isDragging && "opacity-50 shadow-2xl",
                post.status === "SCHEDULED" && "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            )}
        >
            {/* Status indicator line */}
            <div className={cn(
                "absolute top-0 left-0 w-1 h-full rounded-l-xl",
                post.status === "SCHEDULED" && "bg-primary",
                post.status === "PUBLISHED" && "bg-green-500",
                post.status === "FAILED" && "bg-red-500"
            )} />

            {/* Header */}
            <div className="flex items-start justify-between mb-3 pl-2">
                <div className="flex items-center gap-2">
                    {post.platforms.includes("twitter") && (
                        <div className="h-8 w-8 rounded-lg bg-[#1DA1F2]/10 flex items-center justify-center">
                            <Twitter className="h-4 w-4 text-[#1DA1F2]" />
                        </div>
                    )}
                    {post.platforms.includes("linkedin") && (
                        <div className="h-8 w-8 rounded-lg bg-[#0A66C2]/10 flex items-center justify-center">
                            <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-1">
                    {post.status === "SCHEDULED" && (
                        <div
                            {...attributes}
                            {...listeners}
                            className="cursor-grab active:cursor-grabbing p-1.5 hover:bg-muted rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                        >
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                        </div>
                    )}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-all"
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="gap-2">
                                <Eye className="h-4 w-4" />
                                View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                                <Edit3 className="h-4 w-4" />
                                Edit Post
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-red-600 focus:text-red-600">
                                <Trash2 className="h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Content */}
            <p className="text-sm text-foreground/80 line-clamp-3 mb-4 leading-relaxed pl-2">
                {getPostPreview(post)}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pl-2">
                <Badge
                    variant="outline"
                    className={cn("text-[10px] font-semibold border px-2 py-0.5", config.className)}
                >
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {config.label}
                </Badge>
                {post.scheduledAt && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span className="font-medium">
                            {format(parseISO(post.scheduledAt), "h:mm a")}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

// Droppable Day Cell
function DroppableDay({
    day,
    children,
    isCurrentMonth,
    isSelected,
    isTodayDate,
    postCount,
    onSelect,
}: {
    day: Date;
    children: React.ReactNode;
    isCurrentMonth: boolean;
    isSelected: boolean;
    isTodayDate: boolean;
    postCount: number;
    onSelect: () => void;
}) {
    const { setNodeRef, isOver } = useDroppable({
        id: format(day, "yyyy-MM-dd"),
        data: { date: day },
    });

    const isPast = isBefore(day, new Date()) && !isTodayDate;

    return (
        <div
            ref={setNodeRef}
            onClick={onSelect}
            className={cn(
                "min-h-[100px] md:min-h-[120px] p-2 border-b border-r border-border/20 transition-all cursor-pointer relative group",
                isOver && "bg-primary/10 ring-2 ring-primary/40 ring-inset",
                isSelected && "bg-primary/5 ring-1 ring-primary/20 ring-inset",
                !isCurrentMonth && "bg-muted/20",
                isPast && "opacity-50",
                !isPast && !isSelected && "hover:bg-muted/30"
            )}
        >
            {/* Date number */}
            <div className="flex items-center justify-between mb-2">
                <span
                    className={cn(
                        "inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all",
                        isSelected && "bg-primary text-primary-foreground shadow-md shadow-primary/30",
                        isTodayDate && !isSelected && "bg-gradient-to-br from-primary to-primary/70 text-white font-bold shadow-md",
                        !isSelected && !isTodayDate && "group-hover:bg-muted"
                    )}
                >
                    {format(day, "d")}
                </span>
                {postCount > 0 && !isSelected && (
                    <span className="text-[10px] text-primary font-bold px-1.5 py-0.5 rounded-full bg-primary/10">
                        {postCount}
                    </span>
                )}
            </div>

            {/* Posts */}
            <div className="space-y-1">
                {children}
            </div>

            {/* Drop indicator */}
            {isOver && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-primary/5 backdrop-blur-[1px]">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border-2 border-dashed border-primary/40">
                        <Plus className="h-5 w-5 text-primary" />
                    </div>
                </div>
            )}
        </div>
    );
}

export function CalendarView({ posts, onReschedule }: CalendarViewProps) {
    const [currentDate, setCurrentDate] = useState<Date>(new Date());
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [viewMode, setViewMode] = useState<"month" | "week">("month");
    const [activeId, setActiveId] = useState<string | null>(null);
    const [isRescheduling, setIsRescheduling] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 250,
                tolerance: 8,
            },
        }),
        useSensor(KeyboardSensor)
    );

    // Get posts map by date
    const postsMap = new Map<string, Post[]>();
    posts.forEach((post) => {
        if (post.scheduledAt) {
            const dateKey = format(parseISO(post.scheduledAt), "yyyy-MM-dd");
            const existing = postsMap.get(dateKey) || [];
            postsMap.set(dateKey, [...existing, post]);
        }
    });

    // Get calendar days based on view mode
    const getCalendarDays = () => {
        if (viewMode === "week") {
            const weekStart = startOfWeek(currentDate);
            const weekEnd = endOfWeek(currentDate);
            return eachDayOfInterval({ start: weekStart, end: weekEnd });
        }
        const monthStart = startOfMonth(currentDate);
        const monthEnd = endOfMonth(currentDate);
        const calendarStart = startOfWeek(monthStart);
        const calendarEnd = endOfWeek(monthEnd);
        return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
    };

    const calendarDays = getCalendarDays();

    // Navigation handlers
    const goToPrevious = () => {
        if (viewMode === "week") {
            setCurrentDate(subWeeks(currentDate, 1));
        } else {
            setCurrentDate(subMonths(currentDate, 1));
        }
    };

    const goToNext = () => {
        if (viewMode === "week") {
            setCurrentDate(addWeeks(currentDate, 1));
        } else {
            setCurrentDate(addMonths(currentDate, 1));
        }
    };

    const goToToday = () => {
        setCurrentDate(new Date());
        setSelectedDate(new Date());
    };

    // Get posts for selected date
    const selectedDatePosts = posts
        .filter((post) => post.scheduledAt && isSameDay(parseISO(post.scheduledAt), selectedDate))
        .sort((a, b) => {
            if (!a.scheduledAt || !b.scheduledAt) return 0;
            return new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
        });

    // Drag handlers
    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over || !onReschedule) return;

        const postId = (active.id as string).replace("sidebar-", "");
        const newDateStr = over.id as string;
        const post = posts.find((p) => p.id === postId);

        if (!post || post.status !== "SCHEDULED") return;

        const originalDate = post.scheduledAt
            ? parseISO(post.scheduledAt)
            : new Date();
        const targetDate = parseISO(newDateStr + "T00:00:00");

        const newDate = setMinutes(
            setHours(targetDate, originalDate.getHours()),
            originalDate.getMinutes()
        );

        if (isSameDay(originalDate, newDate)) return;

        setIsRescheduling(true);
        try {
            await onReschedule(postId, newDate);
        } finally {
            setIsRescheduling(false);
        }
    };

    const activePost = activeId
        ? posts.find((p) => p.id === activeId || p.id === activeId.replace("sidebar-", ""))
        : null;

    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const getDateRangeLabel = () => {
        if (viewMode === "week") {
            const weekStart = startOfWeek(currentDate);
            const weekEnd = endOfWeek(currentDate);
            return `${format(weekStart, "MMM d")} - ${format(weekEnd, "MMM d, yyyy")}`;
        }
        return format(currentDate, "MMMM yyyy");
    };

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
                {/* Calendar Grid */}
                <Card className="border-border/50 overflow-hidden shadow-sm">
                    <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-muted/30 to-transparent">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <h2 className="text-xl font-bold">
                                    {getDateRangeLabel()}
                                </h2>
                                {isRescheduling && (
                                    <Badge variant="secondary" className="animate-pulse gap-1.5">
                                        <Sparkles className="h-3 w-3" />
                                        Rescheduling...
                                    </Badge>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                {/* View Toggle */}
                                <ToggleGroup
                                    type="single"
                                    value={viewMode}
                                    onValueChange={(v) =>
                                        v && setViewMode(v as "month" | "week")
                                    }
                                    className="bg-muted/50 p-1 rounded-xl border border-border/50"
                                >
                                    <ToggleGroupItem
                                        value="month"
                                        size="sm"
                                        className="h-8 px-3 text-xs data-[state=on]:bg-background data-[state=on]:shadow-sm rounded-lg gap-1.5"
                                    >
                                        <CalendarDays className="h-3.5 w-3.5" />
                                        Month
                                    </ToggleGroupItem>
                                    <ToggleGroupItem
                                        value="week"
                                        size="sm"
                                        className="h-8 px-3 text-xs data-[state=on]:bg-background data-[state=on]:shadow-sm rounded-lg gap-1.5"
                                    >
                                        <CalendarRange className="h-3.5 w-3.5" />
                                        Week
                                    </ToggleGroupItem>
                                </ToggleGroup>

                                {/* Navigation */}
                                <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl border border-border/50">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-lg"
                                        onClick={goToPrevious}
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 px-3 text-xs font-medium rounded-lg"
                                        onClick={goToToday}
                                    >
                                        Today
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-lg"
                                        onClick={goToNext}
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        {/* Weekday headers */}
                        <div className="grid grid-cols-7 border-b border-border/30 bg-muted/20">
                            {weekDays.map((day, i) => (
                                <div
                                    key={day}
                                    className={cn(
                                        "text-center text-xs font-semibold py-3 border-r border-border/20 last:border-r-0",
                                        i === 0 || i === 6
                                            ? "text-muted-foreground"
                                            : "text-foreground"
                                    )}
                                >
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar grid */}
                        <div className="grid grid-cols-7">
                            {calendarDays.map((day) => {
                                const dateKey = format(day, "yyyy-MM-dd");
                                const dayPosts = postsMap.get(dateKey) || [];
                                const isCurrentMonth =
                                    viewMode === "week" ||
                                    day.getMonth() === currentDate.getMonth();
                                const isSelected = isSameDay(day, selectedDate);
                                const isTodayDate = isToday(day);

                                return (
                                    <DroppableDay
                                        key={day.toISOString()}
                                        day={day}
                                        isCurrentMonth={isCurrentMonth}
                                        isSelected={isSelected}
                                        isTodayDate={isTodayDate}
                                        postCount={dayPosts.length}
                                        onSelect={() => setSelectedDate(day)}
                                    >
                                        {dayPosts.slice(0, 3).map((post) => (
                                            <DraggablePostCompact
                                                key={post.id}
                                                post={post}
                                            />
                                        ))}
                                        {dayPosts.length > 3 && (
                                            <div className="text-[10px] text-muted-foreground px-2 py-0.5 bg-muted/50 rounded-lg text-center font-medium">
                                                +{dayPosts.length - 3} more
                                            </div>
                                        )}
                                    </DroppableDay>
                                );
                            })}
                        </div>

                        {/* Legend */}
                        <div className="flex items-center justify-center gap-8 py-4 border-t border-border/30 bg-muted/10">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-primary shadow-sm" />
                                <span className="text-xs text-muted-foreground">Scheduled</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm" />
                                <span className="text-xs text-muted-foreground">Published</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm" />
                                <span className="text-xs text-muted-foreground">Failed</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Selected Date Panel */}
                <Card className="border-border/50 h-fit lg:sticky lg:top-6 shadow-sm overflow-hidden">
                    <CardHeader className="pb-4 border-b border-border/50 bg-gradient-to-r from-muted/30 to-transparent">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-1">
                                    {isToday(selectedDate) ? "Today" : format(selectedDate, "EEEE")}
                                </p>
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Calendar className="h-4 w-4 text-primary" />
                                    </div>
                                    {format(selectedDate, "MMMM d, yyyy")}
                                </h3>
                            </div>
                            <Button size="sm" asChild className="gap-1.5 bg-primary hover:bg-primary/90 shadow-md shadow-primary/20">
                                <Link href="/dashboard/create">
                                    <Plus className="h-4 w-4" />
                                    New Post
                                </Link>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4">
                        {selectedDatePosts.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted/50 mb-4">
                                    <Calendar className="h-7 w-7 text-muted-foreground" />
                                </div>
                                <p className="text-sm font-semibold mb-1">No posts scheduled</p>
                                <p className="text-xs text-muted-foreground mb-5">
                                    This day is wide open for content!
                                </p>
                                <Button variant="outline" size="sm" asChild className="gap-2">
                                    <Link href="/dashboard/create">
                                        <Zap className="h-4 w-4" />
                                        Create a Post
                                        <ArrowRight className="h-3 w-3 ml-1" />
                                    </Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <p className="text-xs text-muted-foreground font-semibold">
                                        {selectedDatePosts.length} post{selectedDatePosts.length !== 1 && "s"} scheduled
                                    </p>
                                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                                        <GripVertical className="h-3 w-3" />
                                        Drag to move
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    {selectedDatePosts.map((post) => (
                                        <PostCard key={post.id} post={post} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Drag Overlay */}
            <DragOverlay>
                {activePost ? (
                    <div className="p-4 bg-card border-2 border-primary/30 rounded-xl shadow-2xl max-w-[220px] rotate-3">
                        <div className="flex items-center gap-2 mb-2">
                            {activePost.platforms.includes("twitter") && (
                                <div className="h-7 w-7 rounded-lg bg-[#1DA1F2]/10 flex items-center justify-center">
                                    <Twitter className="h-3.5 w-3.5 text-[#1DA1F2]" />
                                </div>
                            )}
                            {activePost.platforms.includes("linkedin") && (
                                <div className="h-7 w-7 rounded-lg bg-[#0A66C2]/10 flex items-center justify-center">
                                    <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
                                </div>
                            )}
                            <Badge variant="secondary" className="text-[10px] ml-auto">
                                Moving...
                            </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
                            {activePost.content.twitter
                                ? Array.isArray(activePost.content.twitter)
                                    ? activePost.content.twitter[0]
                                    : activePost.content.twitter
                                : activePost.content.linkedin || "No content"}
                        </p>
                        {activePost.scheduledAt && (
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                                <Clock className="h-3 w-3" />
                                {format(parseISO(activePost.scheduledAt), "h:mm a")}
                            </div>
                        )}
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}
