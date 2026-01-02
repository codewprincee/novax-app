"use client";

import { useState } from "react";
import { CalendarView } from "@/components/CalendarView";
import { api } from "@/lib/api";
import { toast } from "sonner";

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

interface CalendarClientProps {
    initialPosts: Post[];
}

export function CalendarClient({ initialPosts }: CalendarClientProps) {
    const [posts, setPosts] = useState<Post[]>(initialPosts);

    const handleReschedule = async (postId: string, newDate: Date) => {
        // Optimistically update the UI
        const originalPosts = [...posts];

        setPosts(prev => prev.map(post => {
            if (post.id === postId) {
                return {
                    ...post,
                    scheduledAt: newDate.toISOString(),
                };
            }
            return post;
        }));

        try {
            const result = await api.reschedulePost(postId, newDate.toISOString());
            if (result.success) {
                toast.success("Post rescheduled successfully");
            } else {
                // Revert on error
                setPosts(originalPosts);
                toast.error(result.error || "Failed to reschedule post");
            }
        } catch (error: any) {
            // Revert on error
            setPosts(originalPosts);
            toast.error(error.message || "Failed to reschedule post");
        }
    };

    return (
        <CalendarView posts={posts} onReschedule={handleReschedule} />
    );
}
