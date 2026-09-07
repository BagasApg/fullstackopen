import { useParams } from "react-router-dom"

const Blog = ({ blog, user, handleLike, handleRemove }) => {

  const id = useParams().id
  console.log(blog, id)

  if (!blog) {
    return null
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (

    <div style={blogStyle}>
      <h2>
        {blog.author}: {blog.title}
      </h2>

      <div>
        {blog.url}
      </div>
      <div>
        likes {blog.likes}
        <button onClick={handleLike}>Like</button>
      </div>
      <div>
        Added by {blog.user.name}
      </div>
      {user.username === blog.user.username &&
        <button onClick={handleRemove}>Remove</button>
      }
    </div >
  )
}

export default Blog
