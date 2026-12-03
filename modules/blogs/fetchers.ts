import type { BlogApi, BlogsApiResponse } from "./types"

const apiURL  = process.env.NEXT_PUBLIC_API_URL  || "http://localhost:8000/api/v1"

export const urls = {
  apiURL: apiURL ,
}

export async function fetchBlogs() {
  try {
    const response = await fetch(`${urls.apiURL}/blogs`)
    const result: BlogsApiResponse = await response.json()

    if (!response.ok) throw new Error(result.message || "Blogs not found")

    console.log(result, "-fetchBlogs-")

    return {
      success: true,
      message: "success",
      data: result.data.map((item) => {
        const { createdAt, updatedAt, ...rest } = item
        return rest
      }),
      status: response.status,
    }
  } catch (err: any) {
    console.error("-fetchBlogs- error:", err)
    return { success: false, message: err.message, data: null, status: err.status || 0 }
  }
}

export async function fetchBlogBySlug({ blogSlug = "" }) {
  try {
    if (!blogSlug) throw new Error("Invalid slug")

    const response = await fetch(`${urls.apiURL}/blogs/slug/${blogSlug}`, {
      // cache: "no-store"         // Always fetch fresh data; page equivalent: dynamic = "force-dynamic"
      // cache: "force-cache"     // Cache the response; page equivalent: dynamic = "force-static" (not exactly equivalent)
      // next: { revalidate: 60 } // Revalidate cached data after 60 seconds; page equivalent: revalidate = 60
    })
    const result = await response.json()

    if (!response.ok) throw new Error(result.message || "Blog not found")

    console.log(result, "-fetchBlogBySlug-")

    return {
      success: true,
      message: "success",
      data: result.data,
      status: response.status,
    }
  } catch (err: any) {
    console.error("-fetchBlogBySlug- error:", err)
    return { success: false, message: err.message, data: null, status: err.status || 0 }
  }
}
