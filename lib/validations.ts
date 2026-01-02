import { z } from "zod";

// Post content validation
export const twitterContentSchema = z.union([
    z.string().min(1, "Tweet content is required").max(280, "Tweet must be 280 characters or less"),
    z.array(z.string().min(1).max(280)).min(1, "Thread must have at least one tweet").max(10, "Thread can have max 10 tweets")
]);

export const linkedinContentSchema = z.string()
    .min(1, "LinkedIn content is required")
    .max(3000, "LinkedIn post must be 3000 characters or less");

export const postContentSchema = z.object({
    twitter: twitterContentSchema.optional(),
    linkedin: linkedinContentSchema.optional(),
}).refine(
    (data) => data.twitter || data.linkedin,
    { message: "At least one platform content is required" }
);

export const schedulePostSchema = z.object({
    content: postContentSchema,
    platforms: z.array(z.enum(["twitter", "linkedin"]))
        .min(1, "Select at least one platform"),
    scheduledAt: z.string().datetime().optional(),
    postNow: z.boolean().optional(),
    saveAsDraft: z.boolean().optional(),
    category: z.string().optional(),
    timezone: z.string().optional(),
    hashtags: z.array(z.string()).optional(),
}).refine(
    (data) => data.postNow || data.scheduledAt || data.saveAsDraft,
    { message: "Either schedule a time, select 'Post Now', or save as draft" }
);

// AI generation validation
export const generateContentSchema = z.object({
    topic: z.string()
        .min(3, "Topic must be at least 3 characters")
        .max(500, "Topic must be 500 characters or less"),
    model: z.enum(["claude", "gemini"]).optional().default("claude"),
    generateThread: z.boolean().optional().default(false),
    threadCount: z.number().min(2).max(10).optional().default(3),
    style: z.enum(["default", "creator"]).optional().default("creator"),
});

// Auto-post settings validation
export const autoPostSettingsSchema = z.object({
    enabled: z.boolean(),
    postsPerDay: z.number().min(1).max(5),
    includeThread: z.boolean(),
    preferredTopics: z.array(z.string().max(100)).max(10),
    customInstructions: z.string().max(1000).optional(),
    postingTimes: z.array(z.object({
        hour: z.number().min(0).max(23),
        minute: z.number().min(0).max(59),
    })).min(1).max(5),
});

// Type exports
export type SchedulePostInput = z.infer<typeof schedulePostSchema>;
export type GenerateContentInput = z.infer<typeof generateContentSchema>;
export type AutoPostSettingsInput = z.infer<typeof autoPostSettingsSchema>;

// Helper function to validate and return errors
export function validateInput<T>(
    schema: z.ZodSchema<T>,
    data: unknown
): { success: true; data: T } | { success: false; errors: string[] } {
    const result = schema.safeParse(data);

    if (result.success) {
        return { success: true, data: result.data };
    }

    const errors = result.error.issues.map((err) => err.message);
    return { success: false, errors };
}
