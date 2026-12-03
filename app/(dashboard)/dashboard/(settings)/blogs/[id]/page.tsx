"use client"

import { BreadcrumbDemo } from "@/components/index"
import BlogForm from "../BlogForm"
import { useBlogStore } from "@/modules/blogs/store"
import { useEffect } from "react"
import { useParams } from "next/navigation"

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
    label: `Edit`,
  },
]

const page =  () => {
  const { id } = useParams<{ id: string }>()

  const getBlogAsync = useBlogStore((s) => s.getBlogAsync)
  const blog = useBlogStore((s) => s.blog)

  useEffect(() => {
    getBlogAsync({ blogId: id })
  }, [id, getBlogAsync])

  return (
    <main className="blog-section-page p-5 pt-1">
      <h2 className="mb-1 text-2xl capitalize">Blogs</h2>
      <BreadcrumbDemo items={breadcrumbItems} />
      <br />
      <BlogForm blog={blog} />
    </main>
  )
}

export default page
