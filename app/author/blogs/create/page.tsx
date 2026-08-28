import CreateBlogForm from "@/components/blog/CreateBlogForm";

export const metadata = {
  title: "Create Article - Author Studio",
  description: "Write and publish a new blog article.",
};

export default function CreateBlogPage() {
  return (
    <div>
      <CreateBlogForm />
    </div>
  );
}
