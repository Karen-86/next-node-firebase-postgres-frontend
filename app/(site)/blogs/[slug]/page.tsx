import React from "react"
import Template from "./Template"
import * as blogFetchers from "@/modules/blogs/fetchers"
import type { Blog } from "@/modules/blogs/types"
import { notFound } from "next/navigation"

export const revalidate = 60 // 1min
// export const dynamic = "force-dynamic";

// const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug
  const { data } = await blogFetchers.fetchBlogBySlug({ blogSlug: slug })

  if (!data) return null

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      siteName: data.metaTitle,
      type: "article",
      images: data.images?.map((img: any) => `${img.url}`) || [], // Open Graph doesn’t support base64 data URIs.
    },
  }
}

export async function generateStaticParams() {
  const { data } = await blogFetchers.fetchBlogs()
  const blogs = data ?? []

  return blogs?.map((blog) => ({ slug: String(blog.slug) }))
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug

  const { data, status } = await blogFetchers.fetchBlogBySlug({ blogSlug: slug })

  if (status === 404) notFound()
  if (!data) return "No Data"

  return <Template blog={data} />
}
