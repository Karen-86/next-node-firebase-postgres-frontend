"use client"

import React, { useState, useEffect } from "react"
import {
  InputDemo,
  ButtonDemo,
  AccordionDemo,
  UploadImageDemo,
  BlogsPanelSkeleton,
} from "@/components/index"
import { PlusIcon, TrashIcon } from "lucide-react"
import { LOCAL_DATA } from "@/constants/index"
import { v4 as uuidv4 } from "uuid"
import DeleteBlogDialog from "./delete-blog-dialog/DeleteBlogDialog"
import { Blog, CreateBlogInput } from "@/modules/blogs/types"
import { useBlogStore } from "@/modules/blogs/store"
import { successAlert, errorAlert, warningAlert } from "@/lib/utils/alert"
import { useUserStore } from "@/modules/users/store"
import { slugify } from "@/lib/utils/formatters"
import Link from "next/link"
import { Plus, Trash } from "lucide-react"

const { placeholderImage } = LOCAL_DATA.images
const { penIcon } = LOCAL_DATA.svgs
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

const Template = () => {
  const blogs = useBlogStore((s) => s.blogs)
  const isBlogsLoading = useBlogStore((s) => s.isBlogsLoading)
  const getBlogsAsync = useBlogStore((s) => s.getBlogsAsync)
  const currentUser = useUserStore((s) => s.currentUser)

  const targetUser = useUserStore((s) => s.targetUser)

  const [filteredBlogs, setFilteredBlogs] = useState<any[]>([])

  useEffect(() => {
    getBlogsAsync()
  }, [])

  useEffect(() => {
    setFilteredBlogs(blogs)
  }, [blogs])

  return (
    <>
      {isBlogsLoading ? (
        <BlogsPanelSkeleton />
      ) : (
        <div className="blog-list mb-[150px]">
          {filteredBlogs.length ? (
            filteredBlogs.map((blog) => {
              return (
                <div
                  key={blog.id}
                  className="mb-2 flex w-full items-center gap-3 rounded-md border bg-secondary p-3"
                >
                  <img
                    src={blog?.images[0]?.url}
                    className="h-15 w-15 rounded border bg-black object-cover shadow"
                    alt=""
                  />
                  <div className="flex items-center gap-1">
                    <span className="text-xs">Author:</span>
                    <span className="text-xs text-gray-500">
                      {blog.author?.email || 'unknown'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <span className="text-dark min-w-[150px] truncate"> {blog.title}</span>
                  </div>
                  <div className="text-xs text-gray-500">{blog.slug}</div>{" "}
                  <div className="btns">

                  <Link href={`/dashboard/blogs/${blog.id}`}>
                    <ButtonDemo variant="ghostStrong" size="iconSmall" icon={penIcon} />
                  </Link>
                  <DeleteBlogDialog
                    blogId={blog.id}
                    trigger={<ButtonDemo variant="ghostDanger" size="iconSmall" icon={<Trash />} />}
                    />
                    </div>
                </div>
              )
            })
          ) : (
            <h2 className="mb-4 text-3xl text-gray-300">Empty</h2>
          )}

          <Link href="/dashboard/blogs/new">
            <ButtonDemo
              disabled={isBlogsLoading}
              // onClick={() => setFilteredBlogs((prev) => [...prev, {}])}
              icon={<PlusIcon />}
              className="min-h-14 w-full"
              variant="secondary"
              text="Create New Blog"
            />
          </Link>
        </div>
      )}
    </>
  )
}

export default Template
