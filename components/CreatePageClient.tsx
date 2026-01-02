"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { PostComposer } from "@/components/composer/PostComposer";

interface AccountProfile {
    name?: string;
    username?: string;
    image?: string;
}

interface CreatePageClientProps {
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    twitterProfile: AccountProfile | null;
    linkedinProfile: AccountProfile | null;
}

export function CreatePageClient({
    hasTwitter,
    hasLinkedIn,
    twitterProfile,
    linkedinProfile,
}: CreatePageClientProps) {
    const searchParams = useSearchParams();
    const [initialContent, setInitialContent] = useState<string>("");

    // Check for content from URL params or session storage
    useEffect(() => {
        // Check URL params first (from inspiration topics)
        const topic = searchParams.get("topic");
        if (topic) {
            setInitialContent(`Write about: ${topic}`);
            return;
        }

        // Check session storage (from quick post)
        const quickContent = sessionStorage.getItem("quickPostContent");
        if (quickContent) {
            setInitialContent(quickContent);
            sessionStorage.removeItem("quickPostContent");
            sessionStorage.removeItem("quickPostPlatform");
        }
    }, [searchParams]);

    return (
        <div className="h-full">
            <PostComposer
                hasTwitter={hasTwitter}
                hasLinkedIn={hasLinkedIn}
                twitterProfile={twitterProfile}
                linkedinProfile={linkedinProfile}
                initialContent={initialContent}
            />
        </div>
    );
}
