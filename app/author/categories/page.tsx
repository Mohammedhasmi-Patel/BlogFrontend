import CategoryManagement from "@/components/category/CategoryManagement";

export const metadata = {
  title: "Category Management - Author Dashboard",
  description: "Manage and organize your blog article categories.",
};

export default function AuthorCategoriesPage() {
  return (
    <div>
      <CategoryManagement />
    </div>
  );
}
