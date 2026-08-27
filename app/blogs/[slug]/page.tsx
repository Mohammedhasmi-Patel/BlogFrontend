import BlogDetailView from "@/components/blog/BlogDetailView";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default async function SingleBlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  return <BlogDetailView slug={slug} />;
}
