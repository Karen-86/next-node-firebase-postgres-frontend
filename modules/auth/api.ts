import request, { createHeaders } from "@/lib/api/client.js"

export async function register({ body }: any) {
  const url = `/auth/register`
  const headers = createHeaders()
  return await request({ url, method: "POST", headers, body })
}
