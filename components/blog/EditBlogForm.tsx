"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { blogService } from "@/services/blog.service";
import {
  updateBlogSchema,
  UpdateBlogFormData,
} from "@/validations/Blog/blog.validation";
import BlogCoverImageUploader from "@/components/blog/BlogCoverImageUploader";
import BlogCategorySelector from "@/components/blog/BlogCategorySelector";
import BlogContentEditor from "@/components/blog/BlogContentEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/lib/toast";
import { ArrowLeft, FileText, Loader2, Send, Sparkles } from "lucide-react";

interface EditBlogFormProps {
  slug: string;
}

export default function EditBlogForm({ slug }: EditBlogFormProps) {
  const router = useRouter();
  const [blogId, setBlogId] = useState<string | null>(null);
  const [initialContent, setInitialContent] = useState<string>("");
  const [isLoadingBlog, setIsLoadingBlog] = useState(true);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSeo, setShowSeo] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<UpdateBlogFormData>({
    resolver: zodResolver(updateBlogSchema),
    defaultValues: {
      title: "",
      content: "",
      summary: "",
      status: "Draft",
      categoryIds: [],
      seoJson: "",
    },
  });

  const selectedCategoryIds = watch("categoryIds") || [];
  const coverFiles = watch("coverImage");

  useEffect(() => {
    async function loadBlogData() {
      try {
        setIsLoadingBlog(true);
        const res = await blogService.getBySlug(slug);
        if (res.success && res.data) {
          const blog = res.data;
          setBlogId(blog.id);
          setInitialContent(blog.content || "");
          reset({
            title: blog.title,
            content: blog.content,
            summary: blog.summary || "",
            status: (blog.status?.toLowerCase() === "published" ? "Published" : "Draft") as "Draft" | "Published",
            categoryIds: blog.categories?.map((c) => c.id) || [],
            seoJson: blog.seoJson || "",
          });
          if (blog.coverImage) {
            setCoverPreview(blog.coverImage);
          }
        } else {
          toast.error("Article not found.");
          router.push("/blogs");
        }
      } catch {
        toast.error("Failed to load article details.");
        router.push("/blogs");
      } finally {
        setIsLoadingBlog(false);
      }
    }
    if (slug) {
      loadBlogData();
    }
  }, [slug, reset, router]);

  useEffect(() => {
    if (coverFiles && coverFiles.length > 0) {
      const previewUrl = URL.createObjectURL(coverFiles[0]);
      setCoverPreview(previewUrl);
      return () => URL.revokeObjectURL(previewUrl);
    }
  }, [coverFiles]);

  const handleToggleCategory = (id: string) => {
    const current = selectedCategoryIds;
    const updated = current.includes(id)
      ? current.filter((cId) => cId !== id)
      : [...current, id];
    setValue("categoryIds", updated, { shouldValidate: true });
  };

  const handleFormSubmit = async (
    data: UpdateBlogFormData,
    statusOverride?: "Draft" | "Published"
  ) => {
    if (!blogId) return;
    try {
      setIsSubmitting(true);
      const targetStatus = statusOverride || data.status;
      const coverImageFile =
        data.coverImage && data.coverImage.length > 0
          ? data.coverImage[0]
          : null;

      const formData = {
        id: blogId,
        title: data.title.trim(),
        content: data.content,
        summary: data.summary?.trim() || null,
        status: targetStatus,
        seoJson: data.seoJson?.trim() || null,
        coverImage: coverImageFile,
        categoryIds: data.categoryIds,
      };

      const response = await blogService.update(blogId, formData);
      if (response.success) {
        toast.success(response.message || "Blog updated successfully!");
        router.push(`/blogs/${response.data?.slug || slug}`);
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || "Failed to update blog.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingBlog) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto px-4 py-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit((data) => handleFormSubmit(data))} className="space-y-8 max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <Link href={`/blogs/${slug}`} className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="mr-1 size-3.5" /> Back to article
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">Edit Article</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isSubmitting}
            onClick={handleSubmit((d) => handleFormSubmit(d, "Draft"))}
            className="cursor-pointer gap-1.5"
          >
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <FileText className="size-4" />}
            Save Draft
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={isSubmitting}
            onClick={handleSubmit((d) => handleFormSubmit(d, "Published"))}
            className="cursor-pointer gap-1.5 shadow-sm shadow-primary/20"
          >
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            Update & Publish
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-base font-semibold">
            Article Title <span className="text-destructive">*</span>
          </Label>
          <Input id="title" placeholder="Enter an engaging title..." className="text-lg font-medium h-11" {...register("title")} aria-invalid={!!errors.title} />
          {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
        </div>

        <BlogCategorySelector selectedCategoryIds={selectedCategoryIds} onToggleCategory={handleToggleCategory} error={errors.categoryIds?.message} />

        <BlogCoverImageUploader
          preview={coverPreview}
          onClearPreview={() => setCoverPreview(null)}
          register={register}
          setValue={setValue}
          error={errors.coverImage?.message as string | undefined}
        />

        <div className="space-y-2">
          <Label htmlFor="summary" className="text-sm font-semibold">Summary / Excerpt (Optional)</Label>
          <Textarea id="summary" placeholder="A brief overview of your article..." rows={2} {...register("summary")} aria-invalid={!!errors.summary} />
          {errors.summary && <p className="text-xs text-destructive">{errors.summary.message}</p>}
        </div>

        <BlogContentEditor initialContent={initialContent} onChange={(html) => setValue("content", html, { shouldValidate: true })} error={errors.content?.message} />

        <div className="border border-border/60 rounded-xl p-4 bg-muted/10 space-y-3">
          <button type="button" onClick={() => setShowSeo(!showSeo)} className="flex items-center justify-between w-full text-left font-medium text-sm text-foreground cursor-pointer">
            <span className="flex items-center gap-2"><Sparkles className="size-4 text-primary" /> SEO Settings (Optional)</span>
            <span className="text-xs text-muted-foreground">{showSeo ? "Hide" : "Show"}</span>
          </button>
          {showSeo && (
            <div className="pt-2 space-y-2">
              <Label htmlFor="seoJson" className="text-xs text-muted-foreground">SEO Metadata (JSON or custom metadata)</Label>
              <Textarea id="seoJson" placeholder='{"metaDescription": "...", "keywords": ["AI", "Tech"]}' rows={3} {...register("seoJson")} className="font-mono text-xs" />
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
