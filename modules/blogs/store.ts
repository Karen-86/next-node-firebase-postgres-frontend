import { create } from "zustand"
import type { Blog, BlogApiResponse, BlogsApiResponse } from "@/modules/blogs/types"
import * as blogsApi from "@/modules/blogs/api"

const noop = () => {}

type BlogStore = {
  blogs: Blog[]
  blog: Blog | null
  isBlogsLoading: boolean
  isBlogLoading: boolean
  isBlogCreating: boolean
  isBlogUpdating: boolean
  isBlogDeleting: boolean
  getBlogsAsync: (params?: any) => Promise<BlogsApiResponse>
  getBlogAsync: (params?: any) => Promise<BlogApiResponse>
  createBlogAsync: (params?: any) => Promise<BlogApiResponse>
  updateBlogAsync: (params?: any) => Promise<BlogApiResponse>
  deleteBlogAsync: (params?: any) => Promise<BlogApiResponse>
}

export const useBlogStore = create<BlogStore>((set, get) => ({
  blogs: [],
  blog: null,
  isBlogsLoading: false,
  isBlogLoading: false,
  isBlogCreating: false,
  isBlogUpdating: false,
  isBlogDeleting: false,

  getBlogsAsync: async ({ successCB = noop, errorCB = noop } = {}) => {
    set({ isBlogsLoading: true })

    try {
      const resData = await blogsApi.getBlogs()

      if (!resData.success) {
        errorCB(resData)
        return resData
      }
      
      console.log(resData, " =getblogsAsync=")

      set({ blogs: resData.data })

      successCB(resData)
      return resData
    } finally {
      set({ isBlogsLoading: false })
    }
  },

  getBlogAsync: async ({ blogId = "", successCB = noop, errorCB = noop }) => {
    set({ isBlogLoading: true })

    try {
      const resData = await blogsApi.getBlog({ id: blogId })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =getBlogAsync=")

      set({ blog: resData.data })

      successCB(resData)
      return resData
    } finally {
      set({ isBlogLoading: false })
    }
  },

  createBlogAsync: async ({ fields = {}, successCB = noop, errorCB = noop }) => {
    set({ isBlogCreating: true })

    try {
      const resData = await blogsApi.createBlog({  body: fields })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =createBlogAsync=")

      await get().getBlogsAsync()
      successCB(resData)
      return resData
    } finally {
      set({ isBlogCreating: false })
    }
  },

  updateBlogAsync: async ({ blogId = "", fields = {}, successCB = noop, errorCB = noop }) => {
    set({ isBlogUpdating: true })

    try {
      const resData = await blogsApi.updateBlog({ id: blogId, body: fields })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }
      
      console.log(resData, " =updateBlogAsync=")

      await get().getBlogsAsync()
      successCB(resData)
      return resData
    } finally {
      set({ isBlogUpdating: false })
    }
  },

  deleteBlogAsync: async ({ blogId = "", successCB = noop, errorCB = noop }) => {
    set({ isBlogDeleting: true })

    try {
      const resData = await blogsApi.deleteBlog({ id: blogId })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }
      console.log(resData, " =deleteBlogAsync=")

      await get().getBlogsAsync()
      successCB(resData)
      return resData
    } finally {
      set({ isBlogDeleting: false })
    }
  },
}))
