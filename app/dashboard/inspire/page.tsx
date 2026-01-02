import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Flame, TrendingUp, Lightbulb, Bookmark, Search, Filter,
    Heart, MessageCircle, Repeat2, ExternalLink, Sparkles, RefreshCw
} from "lucide-react";
import Link from "next/link";

// Demo viral tweets data
const viralTweets = [
    {
        id: "1",
        author: "@naval",
        avatar: "N",
        content: "Seek wealth, not money or status. Wealth is having assets that earn while you sleep. Money is how we transfer time and wealth. Status is your place in the social hierarchy.",
        likes: 45200,
        retweets: 12300,
        replies: 890,
        category: "Business",
    },
    {
        id: "2",
        author: "@paulg",
        avatar: "P",
        content: "The way to get startup ideas is not to try to think of startup ideas. It's to look for problems, preferably problems you have yourself.",
        likes: 32100,
        retweets: 8700,
        replies: 456,
        category: "Startups",
    },
    {
        id: "3",
        author: "@sahaborig",
        avatar: "S",
        content: "Building in public is the ultimate cheat code. You get feedback, accountability, and distribution all at once. Plus, people root for you.",
        likes: 18900,
        retweets: 4200,
        replies: 312,
        category: "Building",
    },
    {
        id: "4",
        author: "@david_perell",
        avatar: "D",
        content: "Writing is the most scalable professional networking activity. Stay home, research, and write, and let your ideas reach your heroes in their inbox.",
        likes: 24500,
        retweets: 6100,
        replies: 234,
        category: "Writing",
    },
    {
        id: "5",
        author: "@levelsio",
        avatar: "L",
        content: "Don't raise money. Bootstrap. Stay indie. Keep 100% equity. Keep 100% control. Keep 100% freedom. The goal isn't to be big. It's to be free.",
        likes: 38700,
        retweets: 9800,
        replies: 567,
        category: "Indie",
    },
];

const trendingTopics = [
    { name: "AI Tools", count: "15.2K posts", change: "+24%" },
    { name: "Remote Work", count: "8.9K posts", change: "+12%" },
    { name: "SaaS Growth", count: "6.4K posts", change: "+18%" },
    { name: "Personal Branding", count: "12.1K posts", change: "+31%" },
    { name: "Productivity", count: "9.7K posts", change: "+8%" },
];

const categories = ["All", "Business", "Startups", "Building", "Writing", "Indie", "Tech", "Marketing"];

function formatNumber(num: number): string {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
}

export default function InspirePage() {
    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Inspire</h1>
                        <p className="text-muted-foreground text-sm">
                            Discover viral content and trending topics
                        </p>
                    </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Refresh
                </Button>
            </div>

            <Tabs defaultValue="viral" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger value="viral" className="gap-2">
                        <Flame className="h-4 w-4" />
                        Viral Library
                    </TabsTrigger>
                    <TabsTrigger value="trending" className="gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Trending
                    </TabsTrigger>
                    <TabsTrigger value="saved" className="gap-2">
                        <Bookmark className="h-4 w-4" />
                        Saved
                    </TabsTrigger>
                </TabsList>

                {/* Viral Library Tab */}
                <TabsContent value="viral" className="space-y-6">
                    {/* Search and Filter */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search viral tweets..."
                                className="pl-9"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                            {categories.slice(0, 5).map((category) => (
                                <Button
                                    key={category}
                                    variant={category === "All" ? "default" : "outline"}
                                    size="sm"
                                    className="whitespace-nowrap"
                                >
                                    {category}
                                </Button>
                            ))}
                            <Button variant="outline" size="sm">
                                <Filter className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Viral Tweets Grid */}
                    <div className="grid gap-4 md:grid-cols-2">
                        {viralTweets.map((tweet) => (
                            <Card key={tweet.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-4">
                                    {/* Author */}
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                                                {tweet.avatar}
                                            </div>
                                            <span className="font-medium text-sm">{tweet.author}</span>
                                        </div>
                                        <span className="text-xs bg-muted px-2 py-1 rounded-full">
                                            {tweet.category}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <p className="text-sm leading-relaxed mb-4">
                                        {tweet.content}
                                    </p>

                                    {/* Metrics */}
                                    <div className="flex items-center gap-4 text-muted-foreground text-xs mb-4">
                                        <span className="flex items-center gap-1">
                                            <Heart className="h-3.5 w-3.5" />
                                            {formatNumber(tweet.likes)}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Repeat2 className="h-3.5 w-3.5" />
                                            {formatNumber(tweet.retweets)}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MessageCircle className="h-3.5 w-3.5" />
                                            {formatNumber(tweet.replies)}
                                        </span>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 pt-3 border-t">
                                        <Button size="sm" variant="default" className="gap-1.5 flex-1" asChild>
                                            <Link href={`/dashboard/create?remix=${tweet.id}`}>
                                                <Sparkles className="h-3.5 w-3.5" />
                                                Remix with AI
                                            </Link>
                                        </Button>
                                        <Button size="sm" variant="outline" className="gap-1.5">
                                            <Bookmark className="h-3.5 w-3.5" />
                                        </Button>
                                        <Button size="sm" variant="ghost" className="gap-1.5">
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Load More */}
                    <div className="flex justify-center">
                        <Button variant="outline">Load More</Button>
                    </div>
                </TabsContent>

                {/* Trending Tab */}
                <TabsContent value="trending" className="space-y-6">
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-green-500" />
                                Trending Topics Today
                            </CardTitle>
                            <CardDescription>
                                Popular topics in your niche right now
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {trendingTopics.map((topic, index) => (
                                    <div
                                        key={topic.name}
                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className="text-2xl font-bold text-muted-foreground w-8">
                                                {index + 1}
                                            </span>
                                            <div>
                                                <p className="font-medium">{topic.name}</p>
                                                <p className="text-sm text-muted-foreground">{topic.count}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs text-green-600 bg-green-50 dark:bg-green-950/50 px-2 py-1 rounded-full">
                                                {topic.change}
                                            </span>
                                            <Button size="sm" variant="outline" asChild>
                                                <Link href={`/dashboard/create?topic=${encodeURIComponent(topic.name)}`}>
                                                    <Sparkles className="h-3.5 w-3.5 mr-1" />
                                                    Create
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Ideas Generator */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Lightbulb className="h-5 w-5 text-amber-500" />
                                AI Ideas Generator
                            </CardTitle>
                            <CardDescription>
                                Generate post ideas based on trending topics
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Input
                                    placeholder="Enter a topic or niche..."
                                    className="flex-1"
                                />
                                <Button className="gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    Generate Ideas
                                </Button>
                            </div>
                            <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-dashed">
                                <p className="text-sm text-muted-foreground text-center">
                                    Enter a topic and click "Generate Ideas" to get AI-powered post suggestions
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Saved Tab */}
                <TabsContent value="saved" className="space-y-6">
                    <Card className="border-0 shadow-sm">
                        <CardContent className="py-12 text-center">
                            <div className="h-14 w-14 rounded-xl bg-muted flex items-center justify-center mx-auto mb-4">
                                <Bookmark className="h-7 w-7 text-muted-foreground" />
                            </div>
                            <h3 className="font-semibold text-lg mb-2">No saved posts yet</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Save viral tweets to remix them later
                            </p>
                            <Button variant="outline">
                                Browse Viral Library
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
