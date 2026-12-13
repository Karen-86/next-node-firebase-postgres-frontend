import type { BlogApi, BlogsApiResponse, BlogApiResponse } from "./types"

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"

export const urls = {
  apiURL: apiURL,
}

export async function fetchBlogs(): Promise<BlogsApiResponse> {
  const res = await fetch(`${urls.apiURL}/blogs`)
  const data: BlogsApiResponse = await res.json()

  if (!res.ok)
    return {
      success: false,
      message: data.message || "Blogs not found",
      data: null,
      status: res.status,
    }

  console.log(data, "-fetchBlogs-")

  return {
    success: true,
    message: "success",
    data: data.data,
    status: res.status,
  }
}

export async function fetchBlogBySlug({ blogSlug = "" }): Promise<BlogApiResponse> {
  if (!blogSlug) throw new Error("Invalid slug")

  const res = await fetch(`${urls.apiURL}/blogs/slug/${blogSlug}`, {
    // cache: "no-store"         // Always fetch fresh data; page equivalent: dynamic = "force-dynamic"
    // cache: "force-cache"     // Cache the response; page equivalent: dynamic = "force-static" (not exactly equivalent)
    // next: { revalidate: 60 } // Revalidate cached data after 60 seconds; page equivalent: revalidate = 60
  })
  const data = await res.json()
 
  if (!res.ok)
    return {
      success: false,
      message: data.message || "Blogs not found",
      data: null,
      status: res.status,
    }

  console.log(data, "-fetchBlogBySlug-")

  return {
    success: true,
    message: "success",
    data: data.data,
    status: res.status,
  }
}
