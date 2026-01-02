"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Copy, Sparkles, MoreVertical, RefreshCw, Twitter, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";

interface PostTemplate {
    id: string;
    name: string;
    description?: string;
    content: {
        twitter?: string;
        linkedin?: string;
    };
    category?: string;
    isEvergreen?: boolean;
    placeholders: string[];
    useCount: number;
}

// Apply placeholders to template content (client-side utility)
function applyPlaceholders(
    content: string,
    values: Record<string, string>
): string {
    let result = content;
    for (const [key, value] of Object.entries(values)) {
        result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
    }
    return result;
}

interface TemplatesClientProps {
    initialTemplates: PostTemplate[];
}

const CATEGORIES = [
    { value: "general", label: "General" },
    { value: "promotional", label: "Promotional" },
    { value: "educational", label: "Educational" },
    { value: "engagement", label: "Engagement" },
    { value: "news", label: "News" },
    { value: "announcement", label: "Announcement" },
];

export function TemplatesClient({ initialTemplates }: TemplatesClientProps) {
    const [templates, setTemplates] = useState<PostTemplate[]>(initialTemplates);
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showUseDialog, setShowUseDialog] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState<PostTemplate | null>(null);
    const [selectedTemplate, setSelectedTemplate] = useState<PostTemplate | null>(null);
    const [placeholderValues, setPlaceholderValues] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        twitterContent: "",
        linkedinContent: "",
        category: "general",
        isEvergreen: false,
    });

    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            twitterContent: "",
            linkedinContent: "",
            category: "general",
            isEvergreen: false,
        });
        setEditingTemplate(null);
    };

    const handleCreate = async () => {
        if (!formData.name.trim()) {
            toast.error("Template name is required");
            return;
        }

        setLoading(true);
        try {
            const result = await api.createTemplate({
                name: formData.name,
                content: formData.twitterContent || formData.linkedinContent || "",
                category: formData.category,
            });

            if (result.success) {
                // Refresh templates
                window.location.reload();
                toast.success("Template created!");
            } else {
                toast.error(result.error || "Failed to create template");
            }
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        if (!editingTemplate) return;

        setLoading(true);
        try {
            const result = await api.updateTemplate(editingTemplate.id, {
                name: formData.name,
                content: formData.twitterContent || formData.linkedinContent,
                category: formData.category,
            });

            if (result.success) {
                window.location.reload();
                toast.success("Template updated!");
            } else {
                toast.error(result.error || "Failed to update template");
            }
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this template?")) return;

        try {
            const result = await api.deleteTemplate(id);
            if (result.success) {
                setTemplates(templates.filter((t) => t.id !== id));
                toast.success("Template deleted");
            } else {
                toast.error(result.error || "Failed to delete template");
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const openEditDialog = (template: PostTemplate) => {
        setEditingTemplate(template);
        setFormData({
            name: template.name,
            description: template.description || "",
            twitterContent: template.content.twitter || "",
            linkedinContent: template.content.linkedin || "",
            category: template.category || "general",
            isEvergreen: template.isEvergreen || false,
        });
        setShowCreateDialog(true);
    };

    const openUseDialog = (template: PostTemplate) => {
        setSelectedTemplate(template);
        const initialValues: Record<string, string> = {};
        template.placeholders.forEach((p) => {
            initialValues[p] = "";
        });
        setPlaceholderValues(initialValues);
        setShowUseDialog(true);
    };

    const getPreviewContent = () => {
        if (!selectedTemplate) return { twitter: "", linkedin: "" };

        return {
            twitter: selectedTemplate.content.twitter
                ? applyPlaceholders(selectedTemplate.content.twitter, placeholderValues)
                : "",
            linkedin: selectedTemplate.content.linkedin
                ? applyPlaceholders(selectedTemplate.content.linkedin, placeholderValues)
                : "",
        };
    };

    const copyToClipboard = (text: string, platform: string) => {
        navigator.clipboard.writeText(text);
        toast.success(`${platform} content copied!`);
    };

    return (
        <>
            <div className="flex justify-between items-center">
                <div className="flex gap-2">
                    <Select defaultValue="all">
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {CATEGORIES.map((cat) => (
                                <SelectItem key={cat.value} value={cat.value}>
                                    {cat.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <Button onClick={() => { resetForm(); setShowCreateDialog(true); }}>
                    <Plus className="h-4 w-4 mr-2" />
                    New Template
                </Button>
            </div>

            {templates.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <Sparkles className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <h3 className="font-medium mb-2">No templates yet</h3>
                        <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
                            Create reusable templates with placeholders like {"{{name}}"} or {"{{product}}"}
                        </p>
                        <Button onClick={() => setShowCreateDialog(true)}>
                            <Plus className="h-4 w-4 mr-2" />
                            Create Template
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {templates.map((template) => (
                        <Card key={template.id} className="group">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="text-base">{template.name}</CardTitle>
                                        {template.description && (
                                            <CardDescription className="text-xs">
                                                {template.description}
                                            </CardDescription>
                                        )}
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => openEditDialog(template)}>
                                                <Edit2 className="h-4 w-4 mr-2" />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => handleDelete(template.id)}
                                                className="text-destructive"
                                            >
                                                <Trash2 className="h-4 w-4 mr-2" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex gap-2 flex-wrap">
                                    <Badge variant="secondary" className="text-xs">
                                        {template.category}
                                    </Badge>
                                    {template.isEvergreen && (
                                        <Badge variant="outline" className="text-xs text-orange-600">
                                            <RefreshCw className="h-3 w-3 mr-1" />
                                            Evergreen
                                        </Badge>
                                    )}
                                    {template.content.twitter && (
                                        <Badge variant="outline" className="text-xs">
                                            <Twitter className="h-3 w-3 mr-1" />
                                        </Badge>
                                    )}
                                    {template.content.linkedin && (
                                        <Badge variant="outline" className="text-xs">
                                            <Linkedin className="h-3 w-3 mr-1" />
                                        </Badge>
                                    )}
                                </div>

                                {template.placeholders.length > 0 && (
                                    <div className="flex gap-1 flex-wrap">
                                        {template.placeholders.map((p) => (
                                            <Badge key={p} variant="secondary" className="text-xs font-mono">
                                                {`{{${p}}}`}
                                            </Badge>
                                        ))}
                                    </div>
                                )}

                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {template.content.twitter || template.content.linkedin}
                                </p>

                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-xs text-muted-foreground">
                                        Used {template.useCount} times
                                    </span>
                                    <Button size="sm" onClick={() => openUseDialog(template)}>
                                        Use Template
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create/Edit Sheet */}
            <Sheet open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <SheetContent side="right" className="w-full sm:max-w-xl flex flex-col">
                    <SheetHeader className="border-b border-border/30 pb-4">
                        <SheetTitle>
                            {editingTemplate ? "Edit Template" : "Create Template"}
                        </SheetTitle>
                        <SheetDescription>
                            Use {"{{placeholder}}"} syntax for dynamic content
                        </SheetDescription>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto py-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Template Name</Label>
                                <Input
                                    placeholder="e.g., Product Launch"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(v) => setFormData({ ...formData, category: v })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {CATEGORIES.map((cat) => (
                                            <SelectItem key={cat.value} value={cat.value}>
                                                {cat.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Description (optional)</Label>
                            <Input
                                placeholder="What is this template for?"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                                <Twitter className="h-4 w-4 text-orange-500" />
                                Twitter Content
                            </Label>
                            <Textarea
                                placeholder="Check out {{product}}! It's amazing for {{benefit}}. #launch"
                                className="min-h-[100px]"
                                value={formData.twitterContent}
                                onChange={(e) => setFormData({ ...formData, twitterContent: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                                <Linkedin className="h-4 w-4 text-orange-500" />
                                LinkedIn Content
                            </Label>
                            <Textarea
                                placeholder="Excited to announce {{product}}! Here's why it matters..."
                                className="min-h-[120px]"
                                value={formData.linkedinContent}
                                onChange={(e) => setFormData({ ...formData, linkedinContent: e.target.value })}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Switch
                                checked={formData.isEvergreen}
                                onCheckedChange={(v) => setFormData({ ...formData, isEvergreen: v })}
                            />
                            <Label>Evergreen content (can be auto-recycled)</Label>
                        </div>
                    </div>

                    <SheetFooter className="border-t border-border/30 pt-4">
                        <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                            Cancel
                        </Button>
                        <Button onClick={editingTemplate ? handleUpdate : handleCreate} disabled={loading} className="bg-orange-500">
                            {editingTemplate ? "Update" : "Create"} Template
                        </Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>

            {/* Use Template Sheet */}
            <Sheet open={showUseDialog} onOpenChange={setShowUseDialog}>
                <SheetContent side="right" className="w-full sm:max-w-xl flex flex-col">
                    <SheetHeader className="border-b border-border/30 pb-4">
                        <SheetTitle>Use Template: {selectedTemplate?.name}</SheetTitle>
                        <SheetDescription>
                            Fill in the placeholders to generate your content
                        </SheetDescription>
                    </SheetHeader>

                    {selectedTemplate && (
                        <div className="flex-1 overflow-y-auto py-4 space-y-4">
                            {selectedTemplate.placeholders.length > 0 && (
                                <div className="space-y-3">
                                    <Label className="text-base font-medium">Fill in placeholders</Label>
                                    <div className="grid gap-3">
                                        {selectedTemplate.placeholders.map((placeholder) => (
                                            <div key={placeholder} className="space-y-1">
                                                <Label className="text-sm font-mono">{`{{${placeholder}}}`}</Label>
                                                <Input
                                                    placeholder={`Enter ${placeholder}`}
                                                    value={placeholderValues[placeholder] || ""}
                                                    onChange={(e) =>
                                                        setPlaceholderValues({
                                                            ...placeholderValues,
                                                            [placeholder]: e.target.value,
                                                        })
                                                    }
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="space-y-3">
                                <Label className="text-base font-medium">Preview</Label>

                                {getPreviewContent().twitter && (
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label className="text-sm flex items-center gap-2">
                                                <Twitter className="h-4 w-4 text-orange-500" />
                                                Twitter
                                            </Label>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => copyToClipboard(getPreviewContent().twitter, "Twitter")}
                                            >
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="p-3 bg-muted rounded-lg text-sm">
                                            {getPreviewContent().twitter}
                                        </div>
                                    </div>
                                )}

                                {getPreviewContent().linkedin && (
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label className="text-sm flex items-center gap-2">
                                                <Linkedin className="h-4 w-4 text-orange-500" />
                                                LinkedIn
                                            </Label>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => copyToClipboard(getPreviewContent().linkedin, "LinkedIn")}
                                            >
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="p-3 bg-muted rounded-lg text-sm whitespace-pre-wrap">
                                            {getPreviewContent().linkedin}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    <SheetFooter className="border-t border-border/30 pt-4">
                        <Button variant="outline" onClick={() => setShowUseDialog(false)}>
                            Close
                        </Button>
                        <Button asChild className="bg-orange-500">
                            <a
                                href={`/dashboard/create?twitter=${encodeURIComponent(getPreviewContent().twitter)}&linkedin=${encodeURIComponent(getPreviewContent().linkedin)}`}
                            >
                                Create Post with Content
                            </a>
                        </Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </>
    );
}
