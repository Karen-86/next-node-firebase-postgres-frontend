import type { Status } from "@/types"

export type BlogImage = {
  id: string
  url: string
  alt: string
}

// ---------------- DOMAIN / UI ----------------


export type Blog = {
  id: string
  status: Status
  slug: string
  title: string
  description?: string
  content?: string
  metaTitle?: string
  metaDescription?: string
  images?: BlogImage[]
  author?: {
    email?: string
  }
}

// export type BlogWithImage = Blog & {
//   primaryImage: string;
// };

// ---------------- API REQUESTS ----------------



export type CreateBlogInput = {
  status?: Status
  title: string
  description?: string
  content?: string
  metaTitle?: string
  metaDescription?: string
  images?: BlogImage[]
}

export type UpdateBlogInput = Partial<CreateBlogInput>

// ---------------- API RESPONSES ----------------

export type BlogApi = Blog & {
  authorId: string
  createdAt: string
  updatedAt: string
}

export type ApiResponse<T> = {
  success: boolean
  message: string
  data: T | null 
  status?: any
}

export type BlogsApiResponse = ApiResponse<BlogApi[]>
export type BlogApiResponse = ApiResponse<BlogApi>
