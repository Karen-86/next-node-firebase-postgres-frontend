"use client"

import React, { useState, useEffect } from "react"
import {
  InputDemo,
  ButtonDemo,
  AccordionDemo,
  UploadImageDemo,
} from "@/components/index"
import { LOCAL_DATA } from "@/constants/index"
import DeleteBlogDialog from "./delete-blog-dialog/DeleteBlogDialog"
import { Blog, CreateBlogInput } from "@/modules/blogs/types"
import { useBlogStore } from "@/modules/blogs/store"
import { successAlert, errorAlert, warningAlert } from "@/lib/utils/alert"
import { v4 as uuidv4 } from "uuid"
import { Plus, Trash } from "lucide-react"
import { useRouter } from "next/navigation"
import { BlogFormSkeleton } from "@/components/index"

const { placeholderImage } = LOCAL_DATA.images

const BlogForm = ({ blog = null }: { blog: Blog | null }) => {
  const [state, setState] = useState<CreateBlogInput>({
    title: "",
    description: "",
    images: [{ id: uuidv4(), url: placeholderImage, alt: "" }],
  })

  const isBlogCreating = useBlogStore((s) => s.isBlogCreating)
  const isBlogUpdating = useBlogStore((s) => s.isBlogUpdating)
  const isBlogLoading = useBlogStore((s) => s.isBlogLoading)
  const createBlogAsync = useBlogStore((s) => s.createBlogAsync)
  const updateBlogAsync = useBlogStore((s) => s.updateBlogAsync)

  const router = useRouter()

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!blog) {
      createBlogAsync({
        fields: {
          ...(state.title ? { title: state.title } : {}),
          ...(state.description ? { description: state.description } : {}),
          ...(state.images?.length ? { images: state.images } : {}),
        },
        errorCB: (resData: any) => errorAlert(resData.message),
        successCB: (resData: any) => {
          successAlert(resData.message)
          router.push(`/dashboard/blogs/${resData.data.id}`)
        },
      })
    } else {
      updateBlogAsync({
        blogId: blog.id,
        fields: {
          ...(state.title !== blog.title ? { title: state.title } : {}),
          ...(state.description !== blog.description ? { description: state.description } : {}),
          images: state.images,
        },
        errorCB: (data: any) => errorAlert(data.message),
        successCB: (data: any) => successAlert(data.message),
      })
    }
  }

  useEffect(() => {
    if (!blog) return
    // setState((prev) => ({ ...prev, ...blog }))
    setState((prev) => ({ ...blog }))
  }, [blog])

  return (
    <div className="p-4">
      {isBlogLoading ? (
        <BlogFormSkeleton/>
      ) : (
        <form action="" onSubmit={onSubmit} className="">
          <InputDemo
            label="Title"
            name="title"
            placeholder="Enter the blog title"
            type="text"
            onChange={onChange}
            className="mb-5"
            value={state.title || ""}
            //   inputClassName={true ? "is-invalid" : "is-valid"}
          />

          <InputDemo
            label="Description"
            name="description"
            placeholder="Detailed description or excerpt"
            type="text"
            onChange={onChange}
            className="mb-5"
            value={state.description || ""}
            //   inputClassName={true ? "is-invalid" : "is-valid"}
          />

          <BlogImages {...{ state, setState }} />

          <br />
          <br />
          <br />

          <ButtonDemo
            text={`${isBlogCreating ? "Creating..." : isBlogUpdating ? "Updating..." : !blog ? "Create" : "Update"} `}
            className={`w-full`}
            disabled={!state.title || isBlogCreating || isBlogUpdating}
          />
        </form>
      )}

      {blog && (
        <DeleteBlogDialog
          blogId={blog.id}
          successCB={(data: any) => router.push("/dashboard/blogs")}
        />
      )}
    </div>
  )
}

export default BlogForm

const BlogImages = ({
  state,
  setState,
}: {
  state: CreateBlogInput
  setState: React.Dispatch<React.SetStateAction<CreateBlogInput>>
}) => {
  const addImage = () => {
    setState((prev) => ({
      ...prev,
      images: [...(prev.images || []), { id: uuidv4(), url: placeholderImage, alt: "" }],
    }))
  }

  const updateImage = ({ id = "", url = "", alt = "" }) => {
    let tempImages = [...(state.images || [])]

    tempImages = tempImages.map((item) => {
      if (item.id !== id) return { ...item }
      return {
        ...item,
        url: url,
        alt: alt,
      }
    })

    setState((prev) => ({ ...prev, images: tempImages }))
  }

  const deleteImage = (id = "") => {
    setState((prev) => ({
      ...prev,
      images: prev.images?.filter((image) => image.id !== id),
    }))
  }
  return (
    <div>
      {state.images &&
        state.images.map((item: { [key: string]: string }) => {
          return (
            <div key={item.id} className="relative">
              <UploadImageDemo {...item} callback={updateImage} />
              <ButtonDemo
                className="absolute -top-1 right-0"
                size="iconSmall"
                icon={<Trash />}
                variant="ghostDanger"
                onClick={(e) => {
                  e.preventDefault()
                  deleteImage(item.id)
                }}
              />
            </div>
          )
        })}

      <ButtonDemo
        text="Add Image"
        endIcon={<Plus />}
        variant="outline"
        className="ml-auto flex"
        onClick={(e) => {
          e.preventDefault()
          addImage()
        }}
      />
    </div>
  )
}
