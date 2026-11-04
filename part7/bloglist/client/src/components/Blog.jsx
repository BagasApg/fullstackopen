import {
  Card,
  CardContent,
  Typography,
  Link,
  Button
} from '@mui/material'

import { useParams } from "react-router-dom"

const Blog = ({ blog, user = null, handleLike, handleRemove }) => {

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
            <Button sx={{ marginLeft: 2 }} size='small' variant='outlined' onClick={handleLike}>Like</Button>
          }
        </Typography>
        {(user && user.username) === blog.user.username &&
          <Button variant='contained' color='error' size='small' onClick={handleRemove}>Remove</Button>
        }
      </CardContent>
    </Card>
  )
}

export default Blog
