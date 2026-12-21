import {
  Card,
  CardContent,
  Typography,
  Link,
  Button
} from '@mui/material'

import {
  useParams,
  useNavigate
} from "react-router-dom"

import { useBlogs } from '../hooks/useBlogs'

const Blog = ({ blog, user = null }) => {

  const id = useParams().id

  const { addLike, removeBlog } = useBlogs()

  const navigate = useNavigate()

  if (!blog) {
    return null
  }

  const handleAddLike = event => {
    event.preventDefault()

    console.log('liking!', blog)
    addLike(blog)

  }

  const handleRemoveBlog = async () => {
    const { title, author } = blog
    if (window.confirm(`Remove ${title} by ${author} ?`)) {
      removeBlog(blog)

      navigate('/')
    }
  }

  return (

    <Card>
      <CardContent>

        <Typography gutterBottom variant='h5' sx={{ fontWeight: 600 }}>
          {blog.title}
        </Typography>

        <Typography variant='subtitle2' sx={{ mb: 1, color: 'text.secondary' }}>
          by {blog.author}
        </Typography>
        <Link sx={{ mb: 1, display: 'inline-block' }} href={blog.url}>
          {blog.url}
        </Link>
        <Typography variant='subtitle2' sx={{ color: 'text.secondary' }}>
          Added by {blog.user.name}
        </Typography>
        <Typography gutterBottom>
          likes {blog.likes}
          {user &&
            <Button sx={{ marginLeft: 2 }} size='small' variant='outlined' onClick={handleAddLike}>Like</Button>
          }
        </Typography>
        <Typography gutterBottom sx={{ mt: 2, fontWeight: 600 }}>Comments</Typography>
        {blog.comments.length === 0 ?
          <Typography gutterBottom variant='subtitle1'>No comment yet. Be the first!</Typography>
          :
          <ul>
            {blog.comments.map(comment => (
              <li>{comment}</li>
            ))}
          </ul>
        }
        {(user && user.username) === blog.user.username &&
          <Button variant='contained' color='error' size='small' onClick={handleRemoveBlog}>Remove</Button>
        }
      </CardContent>
    </Card>
  )
}

export default Blog
