import * as z from "zod";

const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/svg+xml",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const categorySchema = z.object({
  name: z
    .string()
    .min(3, "Category name must be at least 3 characters long")
    .max(55, "Category name must not exceed 55 characters"),
  description: z
    .string()
    .optional()
    .refine(
      (val) =>
        !val ||
        val.trim().length === 0 ||
        (val.trim().length >= 10 && val.trim().length <= 255),
      "Description must be between 10 and 255 characters"
    ),
  icon: z
    .custom<FileList>()
    .optional()
    .refine(
      (files) =>
        !files || files.length === 0 || (files[0] && files[0].size <= MAX_FILE_SIZE),
      "Icon file size must not exceed 5MB"
    )
    .refine(
      (files) =>
        !files ||
        files.length === 0 ||
        (files[0] &&
          (ACCEPTED_IMAGE_TYPES.includes(files[0].type) ||
            /\.(jpg|jpeg|png|webp|svg)$/i.test(files[0].name))),
      "Only .jpg, .jpeg, .png, .webp, and .svg files are allowed"
    ),
});

export type CategoryFormData = z.infer<typeof categorySchema>;
