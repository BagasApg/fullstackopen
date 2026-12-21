import { useState } from 'react'
import {
  Card,
  CardContent,
  Typography,
  Link,
  Button,
  TextField,
  Stack
} from '@mui/material'

import {
  useNavigate
} from "react-router-dom"

import { useBlogs } from '../hooks/useBlogs'

const Blog = ({ blog, user = null }) => {

  const [comment, setComment] = useState('')

  const { addLike, removeBlog, addComment } = useBlogs()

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

  const handleAddComment = async () => {
    addComment({ id: blog.id, comment })

    setComment('')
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

        <Stack direction="row" spacing={1}>
          <TextField id="outlined-basic" label="Pour your thoughts..." variant="outlined" hiddenLabel size='small' value={comment} onChange={({ target }) => setComment(target.value)} />
          <Button variant="contained" onClick={handleAddComment}>Post</Button>

        </Stack>

        {blog.comments.length === 0 ?
          <Typography gutterBottom variant='subtitle1'>No comment yet. Be the first!</Typography>
          :
          <ul>
            {blog.comments.map((comment, index) => (
              <li key={index}>{comment}</li>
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
