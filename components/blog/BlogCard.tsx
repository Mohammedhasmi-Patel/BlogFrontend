import Link from "next/link";
import { Calendar, Clock, Heart, MessageSquare, User } from "lucide-react";
import { BlogResponseDTO } from "@/types/Blog/blog.type";
import BookmarkButton from "@/components/blog/BookmarkButton";

interface BlogCardProps {
  blog: BlogResponseDTO;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const formattedDate = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:shadow-md">
      <div className="absolute top-3 right-3 z-10">
        <BookmarkButton
          blogId={blog.id}
          initialIsBookmarked={blog.isBookmarked}
          size="icon"
          variant="secondary"
          className="h-8 w-8 rounded-full bg-background/85 backdrop-blur-md shadow-xs hover:bg-background"
        />
      </div>

      {blog.coverImage && (
        <Link href={`/blogs/${blog.slug}`} className="relative aspect-video w-full overflow-hidden bg-muted block">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          {blog.categories && blog.categories.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {blog.categories.map((category) => (
                <span
                  key={category.id}
                  className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                >
                  {category.name}
                </span>
              ))}
            </div>
          )}

          <Link href={`/blogs/${blog.slug}`} className="block">
            <h2 className="text-xl font-bold tracking-tight text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {blog.title}
            </h2>
          </Link>

          {blog.summary && (
            <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
              {blog.summary}
            </p>
          )}
        </div>

        <div className="space-y-3 pt-2 border-t border-border/60">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            {blog.authorId ? (
              <Link
                href={`/authors/${blog.authorId}`}
                className="flex items-center gap-2 group/author hover:opacity-90 transition-opacity"
              >
                {blog.authorAvatar ? (
                  <img
                    src={blog.authorAvatar}
                    alt={blog.authorName || "Author"}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
                <span className="font-medium text-foreground truncate max-w-[110px] sm:max-w-[140px] group-hover/author:text-primary transition-colors">
                  {blog.authorName || "Anonymous"}
                </span>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                {blog.authorAvatar ? (
                  <img
                    src={blog.authorAvatar}
                    alt={blog.authorName || "Author"}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
                <span className="font-medium text-foreground truncate max-w-[110px] sm:max-w-[140px]">
                  {blog.authorName || "Anonymous"}
                </span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Heart
                  className={`h-3.5 w-3.5 ${
                    (blog.isLiked ?? blog.isLike)
                      ? "fill-rose-500 text-rose-500"
                      : "stroke-current text-muted-foreground"
                  }`}
                />
                {blog.likeCount || 0}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {blog.readingTimeMinutes || 1} min
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-3.5 w-3.5" />
                {blog.comments?.length || 0}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
