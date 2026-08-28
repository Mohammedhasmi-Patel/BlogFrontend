import * as z from "zod";

const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const createBlogSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters long")
    .max(200, "Title must not exceed 200 characters"),
  content: z
    .string()
    .min(10, "Content must be at least 10 characters long"),
  summary: z
    .string()
    .max(500, "Summary must not exceed 500 characters")
    .optional()
    .or(z.literal("")),
  status: z.enum(["Draft", "Published"]),
  categoryIds: z
    .array(z.string())
    .min(1, "Please select at least one category"),
  seoJson: z.string().optional().or(z.literal("")),
  coverImage: z
    .custom<FileList>()
    .optional()
    .refine(
      (files) =>
        !files || files.length === 0 || (files[0] && files[0].size <= MAX_FILE_SIZE),
      "Cover image must be 5MB or less"
    )
    .refine(
      (files) =>
        !files ||
        files.length === 0 ||
        (files[0] &&
          (ACCEPTED_IMAGE_TYPES.includes(files[0].type) ||
            /\.(jpg|jpeg|png|webp)$/i.test(files[0].name))),
      "Only .jpg, .jpeg, .png, and .webp images are allowed"
    ),
});

export type CreateBlogFormData = z.infer<typeof createBlogSchema>;
export const updateBlogSchema = createBlogSchema;
export type UpdateBlogFormData = z.infer<typeof updateBlogSchema>;
