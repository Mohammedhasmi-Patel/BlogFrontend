import * as z from "zod";

export const createCommentSchema = z.object({
  commentText: z
    .string()
    .min(1, "Comment cannot be empty")
    .max(1000, "Comment cannot exceed 1000 characters"),
});

export type CreateCommentFormData = z.infer<typeof createCommentSchema>;
