"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Image, Video, X, Upload, FileImage } from "lucide-react";
import { cn } from "@/lib/utils";

interface MediaFile {
    id: string;
    file: File;
    preview: string;
    type: "image" | "video";
}

interface MediaUploadProps {
    onMediaChange: (files: MediaFile[]) => void;
    maxFiles?: number;
    className?: string;
}

export function MediaUpload({ onMediaChange, maxFiles = 4, className }: MediaUploadProps) {
    const [files, setFiles] = useState<MediaFile[]>([]);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const newFiles: MediaFile[] = acceptedFiles.slice(0, maxFiles - files.length).map(file => ({
            id: Math.random().toString(36).substring(7),
            file,
            preview: URL.createObjectURL(file),
            type: file.type.startsWith("video") ? "video" : "image"
        }));

        const updatedFiles = [...files, ...newFiles].slice(0, maxFiles);
        setFiles(updatedFiles);
        onMediaChange(updatedFiles);
    }, [files, maxFiles, onMediaChange]);

    const removeFile = (id: string) => {
        const updatedFiles = files.filter(f => f.id !== id);
        setFiles(updatedFiles);
        onMediaChange(updatedFiles);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
            'video/*': ['.mp4', '.mov', '.webm']
        },
        maxFiles: maxFiles - files.length,
        disabled: files.length >= maxFiles
    });

    return (
        <div className={cn("space-y-3", className)}>
            {/* Dropzone */}
            {files.length < maxFiles && (
                <div
                    {...getRootProps()}
                    className={cn(
                        "border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors",
                        isDragActive
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50 hover:bg-muted/50",
                        files.length >= maxFiles && "opacity-50 cursor-not-allowed"
                    )}
                >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Image className="h-5 w-5" />
                            <Video className="h-5 w-5" />
                        </div>
                        {isDragActive ? (
                            <p className="text-sm text-primary">Drop files here...</p>
                        ) : (
                            <>
                                <p className="text-sm">
                                    <span className="text-primary font-medium">Click to upload</span>
                                    {" "}or drag and drop
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Images (JPG, PNG, GIF) or Videos (MP4, MOV)
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {files.length}/{maxFiles} files
                                </p>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Preview Grid */}
            {files.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                    {files.map((file) => (
                        <div
                            key={file.id}
                            className="relative group rounded-lg overflow-hidden bg-muted aspect-video"
                        >
                            {file.type === "image" ? (
                                <img
                                    src={file.preview}
                                    alt="Preview"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <video
                                    src={file.preview}
                                    className="w-full h-full object-cover"
                                />
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={() => removeFile(file.id)}
                                    className="p-1.5 bg-white rounded-full text-slate-700 hover:bg-slate-100"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="absolute bottom-1 left-1">
                                {file.type === "video" ? (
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
