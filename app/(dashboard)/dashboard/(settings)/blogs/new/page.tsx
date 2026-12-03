import { BreadcrumbDemo } from "@/components/index";
import BlogForm from "../BlogForm";

const page = async () => {

  const breadcrumbItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
    },
    {
      href: "/dashboard/blogs",
      label: "Blogs",
    },
    {
      label: `New`,
    },
  ];

  return (
    <main className="blog-section-page p-5 pt-1">
      <h2 className="text-2xl mb-1 capitalize">Blogs</h2>
      <BreadcrumbDemo items={breadcrumbItems} />
      <br />
      <BlogForm blog={null} />
    </main>
  );
};

export default page;
