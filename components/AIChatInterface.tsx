"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Send,
    Loader2,
    Sparkles,
    User,
    Copy,
    Check,
    Wand2,
    Twitter,
    Linkedin,
    RefreshCw,
    List,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
    suggestions?: {
        twitter?: string;
        linkedin?: string;
        thread?: string[];
    };
    isThread?: boolean;
}

interface AIChatInterfaceProps {
    onSelectContent?: (content: string) => void;
    placeholder?: string;
}

export function AIChatInterface({ onSelectContent, placeholder }: AIChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            role: "assistant",
            content: "Hi! I'm your AI writing assistant. Tell me what you'd like to post about, and I'll generate engaging content for you.\n\nTry asking:\n• \"Write a tweet about productivity\"\n• \"Create a LinkedIn post announcing my new project\"\n• \"Generate a thread about startup lessons\"",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [generationType, setGenerationType] = useState<"single" | "thread">("single");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        const currentInput = input;
        setInput("");
        setIsLoading(true);

        try {
            let suggestions: Message["suggestions"] = {};
            let responseContent = "";
            let isThread = false;

            if (generationType === "thread") {
                // Generate thread
                const result = await api.generateThread({
                    topic: currentInput,
                    threadLength: 5,
                });

                const data = result.data as { thread?: string[] };
                if (result.success && data?.thread) {
                    suggestions.thread = data.thread;
                    isThread = true;
                    responseContent = `Here's your thread with ${data.thread.length} tweets:\n\n${data.thread.map((t, i) => `**${i + 1}.** ${t}`).join('\n\n')}`;
                } else {
                    responseContent = result.error || "Couldn't generate thread. Please try again.";
                }
            } else {
                // Generate single posts for both platforms
                const [twitterResult, linkedinResult] = await Promise.all([
                    api.generatePost({ topic: currentInput, platform: "twitter" }),
                    api.generatePost({ topic: currentInput, platform: "linkedin" }),
                ]);

                const twitterData = twitterResult.data as { content?: string };
                const linkedinData = linkedinResult.data as { content?: string };

                if (twitterResult.success && twitterData?.content) {
                    suggestions.twitter = twitterData.content;
                }
                if (linkedinResult.success && linkedinData?.content) {
                    suggestions.linkedin = linkedinData.content;
                }

                if (suggestions.twitter || suggestions.linkedin) {
                    responseContent = "Here's what I generated:\n\n";
                    if (suggestions.twitter) {
                        responseContent += `**Twitter:**\n${suggestions.twitter}\n\n`;
                    }
                    if (suggestions.linkedin) {
                        responseContent += `**LinkedIn:**\n${suggestions.linkedin}`;
                    }
                } else {
                    responseContent = "I couldn't generate content. Please try again with a different prompt.";
                }
            }

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: responseContent,
                timestamp: new Date(),
                suggestions: Object.keys(suggestions).length > 0 ? suggestions : undefined,
                isThread,
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error: any) {
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: `Sorry, I encountered an error: ${error.message || "Please try again."}`,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const copyToClipboard = async (text: string, id: string) => {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        toast.success("Copied to clipboard");
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleUseContent = (content: string) => {
        if (onSelectContent) {
            onSelectContent(content);
        }
    };

    const regenerate = (prompt: string) => {
        setInput(prompt);
        setTimeout(() => handleSend(), 100);
    };

    const quickPrompts = [
        "Write a viral tweet",
        "LinkedIn announcement",
        "Thread about my journey",
        "Motivational post",
    ];

    return (
        <div className="flex flex-col h-[600px]">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={cn(
                            "flex gap-3",
                            message.role === "user" ? "justify-end" : "justify-start"
                        )}
                    >
                        {message.role === "assistant" && (
                            <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                        )}

                        <div
                            className={cn(
                                "max-w-[85%] rounded-2xl px-4 py-3",
                                message.role === "user"
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted/70"
                            )}
                        >
                            <div className="text-sm whitespace-pre-wrap leading-relaxed">
                                {message.content}
                            </div>

                            {/* Action buttons for assistant messages with suggestions */}
                            {message.role === "assistant" && message.suggestions && (
                                <div className="mt-4 pt-3 border-t border-border/30 space-y-3">
                                    {/* Twitter suggestion */}
                                    {message.suggestions.twitter && (
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-8 text-xs gap-1.5"
                                                onClick={() => copyToClipboard(message.suggestions!.twitter!, `${message.id}-twitter`)}
                                            >
                                                {copiedId === `${message.id}-twitter` ? (
                                                    <Check className="h-3 w-3" />
                                                ) : (
                                                    <Copy className="h-3 w-3" />
                                                )}
                                                Copy Twitter
                                            </Button>
                                            {onSelectContent && (
                                                <Button
                                                    size="sm"
                                                    className="h-8 text-xs gap-1.5"
                                                    onClick={() => handleUseContent(message.suggestions!.twitter!)}
                                                >
                                                    <Twitter className="h-3 w-3" />
                                                    Use
                                                </Button>
                                            )}
                                        </div>
                                    )}

                                    {/* LinkedIn suggestion */}
                                    {message.suggestions.linkedin && (
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-8 text-xs gap-1.5"
                                                onClick={() => copyToClipboard(message.suggestions!.linkedin!, `${message.id}-linkedin`)}
                                            >
                                                {copiedId === `${message.id}-linkedin` ? (
                                                    <Check className="h-3 w-3" />
                                                ) : (
                                                    <Copy className="h-3 w-3" />
                                                )}
                                                Copy LinkedIn
                                            </Button>
                                            {onSelectContent && (
                                                <Button
                                                    size="sm"
                                                    className="h-8 text-xs gap-1.5"
                                                    onClick={() => handleUseContent(message.suggestions!.linkedin!)}
                                                >
                                                    <Linkedin className="h-3 w-3" />
                                                    Use
                                                </Button>
                                            )}
                                        </div>
                                    )}

                                    {/* Thread suggestion */}
                                    {message.suggestions.thread && (
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-8 text-xs gap-1.5"
                                                onClick={() => copyToClipboard(message.suggestions!.thread!.join('\n\n'), `${message.id}-thread`)}
                                            >
                                                {copiedId === `${message.id}-thread` ? (
                                                    <Check className="h-3 w-3" />
                                                ) : (
                                                    <Copy className="h-3 w-3" />
                                                )}
                                                Copy Thread
                                            </Button>
                                            {onSelectContent && (
                                                <Button
                                                    size="sm"
                                                    className="h-8 text-xs gap-1.5"
                                                    onClick={() => handleUseContent(message.suggestions!.thread![0])}
                                                >
                                                    <List className="h-3 w-3" />
                                                    Use in Editor
                                                </Button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {message.role === "user" && (
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <User className="h-4 w-4" />
                            </div>
                        )}
                    </div>
                ))}

                {isLoading && (
                    <div className="flex gap-3">
                        <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                            <Sparkles className="h-4 w-4 text-white animate-pulse" />
                        </div>
                        <div className="bg-muted/70 rounded-2xl px-4 py-3">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                {generationType === "thread" ? "Generating thread..." : "Generating content..."}
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts - show only at start */}
            {messages.length <= 1 && (
                <div className="px-4 pb-3">
                    <p className="text-xs text-muted-foreground mb-2">Try these:</p>
                    <div className="flex flex-wrap gap-2">
                        {quickPrompts.map((prompt) => (
                            <Button
                                key={prompt}
                                variant="outline"
                                size="sm"
                                className="text-xs h-7"
                                onClick={() => setInput(prompt)}
                            >
                                {prompt}
                            </Button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input Area */}
            <div className="border-t border-border/50 p-4 space-y-3">
                {/* Generation Type Toggle */}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Generate:</span>
                    <div className="flex gap-1 p-0.5 bg-muted rounded-lg">
                        <button
                            onClick={() => setGenerationType("single")}
                            className={cn(
                                "px-3 py-1 rounded-md text-xs font-medium transition-all",
                                generationType === "single"
                                    ? "bg-background shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Single Post
                        </button>
                        <button
                            onClick={() => setGenerationType("thread")}
                            className={cn(
                                "px-3 py-1 rounded-md text-xs font-medium transition-all",
                                generationType === "thread"
                                    ? "bg-background shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Thread
                        </button>
                    </div>
                </div>

                {/* Input */}
                <div className="flex gap-2">
                    <Textarea
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder || "Describe what you want to post..."}
                        className="min-h-[48px] max-h-32 resize-none"
                        rows={1}
                    />
                    <Button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        size="icon"
                        className="h-12 w-12 flex-shrink-0 bg-orange-500 hover:bg-orange-600"
                    >
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                    Press Enter to send, Shift+Enter for new line
                </p>
            </div>
        </div>
    );
}
