import AuthorProfileView from "@/components/author/AuthorProfileView";

interface AuthorPageProps {
  params: Promise<{ authorId: string }>;
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { authorId } = await params;
  return <AuthorProfileView authorId={authorId} />;
}
