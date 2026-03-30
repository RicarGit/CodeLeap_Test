import { useInfiniteQuery } from "@tanstack/react-query"
import { getPosts } from "./posts.api"

export const usePosts = () => useInfiniteQuery({
  queryKey: ['posts'],
  queryFn: getPosts,
  initialPageParam: undefined,
  getNextPageParam: (lastPage) => lastPage.next
})