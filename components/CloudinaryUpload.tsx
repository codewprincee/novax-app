"use client";

import { CldUploadWidget } from "next-cloudinary";
import { ImagePlus, X, FileImage, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface UploadedMedia {
    url: string;
    publicId: string;
    type: "image" | "video";
    width?: number;
    height?: number;
}

interface CloudinaryUploadProps {
    onUpload: (media: UploadedMedia) => void;
    onRemove?: (publicId: string) => void;
    media?: UploadedMedia[];
    maxFiles?: number;
    className?: string;
    buttonOnly?: boolean;
}

export function CloudinaryUpload({
    onUpload,
    onRemove,
    media = [],
    maxFiles = 4,
    className,
    buttonOnly = false
}: CloudinaryUploadProps) {
    const canUpload = media.length < maxFiles;

    const handleSuccess = (result: any) => {
        if (result.info) {
            const uploadedMedia: UploadedMedia = {
                url: result.info.secure_url,
                publicId: result.info.public_id,
                type: result.info.resource_type === "video" ? "video" : "image",
                width: result.info.width,
                height: result.info.height,
            };
            onUpload(uploadedMedia);
        }
    };

    if (buttonOnly) {
        return (
            <CldUploadWidget
                uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                options={{
                    maxFiles: maxFiles - media.length,
                    resourceType: "auto",
                    sources: ["local", "url", "camera"],
                    multiple: true,
                    maxFileSize: 10000000, // 10MB
                    clientAllowedFormats: ["jpg", "jpeg", "png", "gif", "webp", "mp4", "mov"],
                }}
                onSuccess={handleSuccess}
            >
                {({ open }) => (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        onClick={() => canUpload && open()}
                        disabled={!canUpload}
                    >
                        <ImagePlus className="w-4 h-4" />
                    </Button>
                )}
            </CldUploadWidget>
        );
    }

    return (
        <div className={cn("space-y-3", className)}>
            {/* Upload Button */}
            {canUpload && (
                <CldUploadWidget
                    uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                    options={{
                        maxFiles: maxFiles - media.length,
                        resourceType: "auto",
                        sources: ["local", "url", "camera"],
                        multiple: true,
                        maxFileSize: 10000000,
                        clientAllowedFormats: ["jpg", "jpeg", "png", "gif", "webp", "mp4", "mov"],
                    }}
                    onSuccess={handleSuccess}
                >
                    {({ open }) => (
                        <div
                            onClick={() => open()}
                            className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors border-border hover:border-primary/50 hover:bg-muted/50"
                        >
                            <div className="flex flex-col items-center gap-2">
                                <ImagePlus className="h-6 w-6 text-muted-foreground" />
                                <p className="text-sm">
                                    <span className="text-primary font-medium">Click to upload</span>
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Images or Videos ({media.length}/{maxFiles})
                                </p>
                            </div>
                        </div>
                    )}
                </CldUploadWidget>
            )}

            {/* Preview Grid */}
            {media.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                    {media.map((item) => (
                        <div
                            key={item.publicId}
                            className="relative group rounded-lg overflow-hidden bg-muted aspect-video"
                        >
                            {item.type === "image" ? (
                                <img
                                    src={item.url}
                                    alt="Preview"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <video
                                    src={item.url}
                                    className="w-full h-full object-cover"
                                />
                            )}
                            {onRemove && (
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button
                                        type="button"
                                        onClick={() => onRemove(item.publicId)}
                                        className="p-1.5 bg-white rounded-full text-slate-700 hover:bg-slate-100"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            )}
                            <div className="absolute bottom-1 left-1">
                                {item.type === "video" ? (
                                    <Video className="h-4 w-4 text-white drop-shadow" />
                                ) : (
                                    <FileImage className="h-4 w-4 text-white drop-shadow" />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
