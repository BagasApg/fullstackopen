import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAll, create, update, remove, addComment as addCommentService } from '../services/blogs'

export const useBlogs = () => {
  const queryClient = useQueryClient()

  const result = useQuery({
    queryKey: ['blogs'],
    queryFn: getAll,
    refetchOnWindowFocus: false
  })

  const newBlogMutation = useMutation({
    mutationFn: create,
    onSuccess: newBlog => {
      const blogs = queryClient.getQueryData(['blogs'])
      console.log(newBlog, 'baru!')
      queryClient.setQueryData(['blogs'], blogs.concat(newBlog))
    }
  })

  const updateBlogMutation = useMutation({
    mutationFn: update,
    onSuccess: () => {
      console.log('halo')
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
  })

  const removeBlogMutation = useMutation({
    mutationFn: remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
  })

  const addCommentMutation = useMutation({
    mutationFn: addCommentService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
  })

  return {
    blogs: result.data,
    isPending: result.isPending,
    addBlog: content => newBlogMutation.mutate({ ...content, likes: 0 }),
    addLike: blog => updateBlogMutation.mutate({ ...blog, user: blog.user.id, likes: blog.likes + 1 }),
    removeBlog: blog => removeBlogMutation.mutate(blog.id),
    addComment: ({ id, comment }) => addCommentMutation.mutate({ id, comment })
  }

}
