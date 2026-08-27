import Link from "next/link";
import { Bookmark, Calendar, Heart, User, ArrowUpRight } from "lucide-react";
import { BookmarkBlogListingResponseDTO } from "@/types/Bookmark/bookmark.type";

interface BookmarkCardProps {
  bookmark: BookmarkBlogListingResponseDTO;
}

export default function BookmarkCard({ bookmark }: BookmarkCardProps) {
  const formattedDate = new Date(bookmark.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:shadow-md hover:border-primary/30">
      {bookmark.coverImage && (
        <Link
          href={`/blogs/${bookmark.slug}`}
          className="relative aspect-video w-full overflow-hidden bg-muted block"
        >
          <img
            src={bookmark.coverImage}
            alt={bookmark.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 rounded-full bg-background/80 p-1.5 backdrop-blur-md text-amber-500 shadow-sm">
            <Bookmark className="h-4 w-4 fill-amber-500 text-amber-500" />
          </div>
        </Link>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2.5">
          <Link href={`/blogs/${bookmark.slug}`} className="block group-hover:text-primary transition-colors">
            <h2 className="text-lg font-bold tracking-tight text-foreground line-clamp-2 leading-snug flex items-start justify-between gap-2">
              <span>{bookmark.title}</span>
              <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-1 translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-primary shrink-0 mt-1" />
            </h2>
          </Link>

          {bookmark.summary && (
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {bookmark.summary}
            </p>
          )}
        </div>

        <div className="space-y-3 pt-3 border-t border-border/60">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
                <User className="h-3.5 w-3.5" />
              </div>
              <span className="font-medium text-foreground truncate max-w-[110px] sm:max-w-[140px]">
                {bookmark.authorName || "Anonymous"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Heart
                  className={`h-3.5 w-3.5 ${
                    bookmark.isLiked
                      ? "fill-rose-500 text-rose-500"
                      : "stroke-current text-muted-foreground"
                  }`}
                />
                {bookmark.likeCount || 0}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Saved on {formattedDate}</span>
            </div>

            <Link
              href={`/blogs/${bookmark.slug}`}
              className="font-medium text-primary hover:underline"
            >
              Read post &rarr;
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
