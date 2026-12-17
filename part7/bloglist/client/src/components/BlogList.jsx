import { Link } from 'react-router-dom'

import { useBlogs } from '../hooks/useBlogs'

const BlogList = () => {

  const { blogs, isPending } = useBlogs()

  if (isPending) return null
  console.log(blogs)
  return (
    <div>

      <h2>blogs</h2>
      <ul>

        {([...blogs].sort((a, b) => b.likes - a.likes)).map(blog => (
          <li key={blog.id}><Link to={
            `/blogs/${blog.id}`
          }>{blog.title}</Link></li>
        ))}
      </ul>
    </div>
  )

}

export default BlogList
