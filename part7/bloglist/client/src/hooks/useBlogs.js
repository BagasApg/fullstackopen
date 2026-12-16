import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAll, create } from '../services/blogs'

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

  return {
    blogs: result.data,
    isPending: result.isPending,
    addBlog: content => newBlogMutation.mutate({ ...content, likes: 0 })
  }

}
