import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createPost, deletePost, updatePost } from "./posts.api"
import { toast } from "react-toastify"

export const useCreatePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createPost,
    onMutate: () => {
      const toastId = toast.loading("Creating post...")
      return { toastId }
    },
    onSuccess: (_data, _variables, { toastId }) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.update(toastId, { render: "Post created.", type: 'success', isLoading: false, autoClose: 3000 })
    },
    onError: (error, _variables, onMutate) => {
      if (onMutate?.toastId) {
        toast.update(onMutate.toastId, { render: "Error creating post.", type: 'error', isLoading: false, autoClose: 3000 })
      }

      console.error(error)
    }
  })
}

export const useDeletePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deletePost,
    onMutate: () => {
      const toastId = toast.loading("Deleting post...")
      return { toastId }
    },
    onSuccess: (_data, _variables, { toastId }) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.update(toastId, { render: "Post deleted.", type: 'success', isLoading: false, autoClose: 3000 })
    },
    onError: (error, _variables, onMutate) => {
      if (onMutate?.toastId) {
        toast.update(onMutate.toastId, { render: "Error deleting post.", type: 'error', isLoading: false, autoClose: 3000 })
      }

      console.error(error)
    }
  })
}

export const useUpdatePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updatePost,
    onMutate: () => {
      const toastId = toast.loading("Updating post...")
      return { toastId }
    },
    onSuccess: (_data, _variables, { toastId }) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.update(toastId, { render: "Post updated.", type: 'success', isLoading: false, autoClose: 3000 })
    },
    onError: (error, _variables, onMutate) => {
      if (onMutate?.toastId) {
        toast.update(onMutate.toastId, { render: "Error updating post.", type: 'error', isLoading: false, autoClose: 3000 })
      }

      console.error(error)
    }
  })
}