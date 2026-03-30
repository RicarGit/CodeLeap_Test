import { postSchema } from "../../components/Post"
import { API_URL } from '../../config/api'
import { z } from 'zod'

const postCreateSchema = z.object({
  username: z.string(),
  title: z.string(),
  content: z.string()
})

const postUpdateSchema = z.object({
  id: z.number(),
  data: postCreateSchema.omit({ username: true })
})

const postDataSchema = postSchema.extend({
  id: z.number(),
  author_ip: z.ipv4().or(z.ipv6())
}).omit({ user_id: true })

const apiDataSchema = z.object({
  count: z.number(),
  next: z.string().or(z.null()),
  previous: z.string().or(z.null()),
  results: z.array(postDataSchema)
})

type PostCreate = z.infer<typeof postCreateSchema>
type FetchPostData = z.infer<typeof apiDataSchema>
type PostUpdate = z.infer<typeof postUpdateSchema>

export const getPosts = async ({ pageParam }: { pageParam?: string }): Promise<FetchPostData> => {
  const url = pageParam ?? API_URL

  const response = await fetch(url)
  if (!response.ok) throw new Error("Error: Fail to load posts")

  const json = await response.json()
  const parsedData = apiDataSchema.safeParse(json)

  if (!parsedData.success) {
    console.error(z.treeifyError(parsedData.error))
    throw new Error("Invalid API response format")
  }

  return parsedData.data
}

export const createPost = async (data: PostCreate) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })

  if (!response.ok) throw new Error("Error: Fail to create a post")

  const json = await response.json()
  const parsedData = postDataSchema.safeParse(json)

  if (!parsedData.success) {
    console.error(z.treeifyError(parsedData.error))
    throw new Error("Invalid API response format")
  }

  return parsedData.data
}

export const updatePost = async ({ id, data }: PostUpdate) => {
  const response = await fetch(`${API_URL}${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })

  if (!response.ok) throw new Error("Error: Fail to update post")

  const json = await response.json()
  const parsedData = postDataSchema.safeParse(json)

  if (!parsedData.success) {
    console.error(z.treeifyError(parsedData.error))
    throw new Error("Invalid API response format")
  }

  return parsedData.data
}

export const deletePost = async (id: number) => {
  const response = await fetch(`${API_URL}${id}/`, {
    method: 'DELETE'
  })

  if (!response.ok) throw new Error("Error: Fail to delete post")
}