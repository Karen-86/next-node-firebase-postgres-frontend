"use client"

import React, { useEffect } from "react"
import { BlogCard } from "@/components/index.js"
import { Blog } from "@/modules/blogs/types"
import { useBlogStore } from "@/modules/blogs/store"
import { useAuthStore } from "@/modules/auth/store"

export default function Template({ blogs }: { blogs: Blog[] }) {
  return (
    <main className="blog-page">
      <HeroSection blogs={blogs} />
    </main>
  )
}

const HeroSection = ({ blogs }: { blogs: Blog[] }) => {
  return (
    <section className="hero p-0!" id="blog-page">
      <h2 className="text-1xl mx-auto mb-8 w-fit font-medium! uppercase">
        <div className="pb-2">From the blog</div>
        <div className="line mx-auto h-[3px] w-[70%] bg-black"></div>
      </h2>
      <div className="blog-list grid gap-5 md:grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
        {blogs.map((blogItem: any, index: any) => {
          return (
            <BlogCard
              key={index}
              {...{
                ...blogItem,
                description: blogItem.shortDescription,
                image: blogItem.images[0].url,
              }}
            />
          )
        })}
      </div>
    </section>
  )
}
