import Template from "./Template"
import * as blogFetchers from "@/modules/blogs/fetchers"

export const revalidate = 60 // 1min

export default async function Blogs() {
  const { data } = await blogFetchers.fetchBlogs()

  if (!data) return "No Data"

  return <Template blogs={data} />
}
