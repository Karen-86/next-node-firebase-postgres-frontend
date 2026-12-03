import { BreadcrumbDemo } from "@/components/index";
import Template from "./Template";

const page = async () => {

  const breadcrumbItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
    },
    {
      label: `blogs`,
    },
  ];

  return (
    <main className="blog-section-page p-5 pt-1">
      <h2 className="text-2xl mb-1 capitalize">Blogs</h2>
      <BreadcrumbDemo items={breadcrumbItems} />
      <br />
      <Template  />
    </main>
  );
};

export default page;
