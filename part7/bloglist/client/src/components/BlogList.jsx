import { Link } from 'react-router-dom'

import {
  Typography,
  List,
  ListItem,
  ListItemText
} from '@mui/material'

import { useBlogs } from '../hooks/useBlogs'

const BlogList = () => {

  const { blogs, isPending } = useBlogs()

  if (isPending) return null

  return (
    <div>

      <Typography variant='h5' sx={{ fontWeight: 600 }} gutterBottom>Blogs</Typography>
      <List>

        {([...blogs].sort((a, b) => b.likes - a.likes)).map(blog => (
          <ListItem key={blog.id}><Link color='primary' to={
            `/blogs/${blog.id}`
          }><Typography variant='subtitle1'>{blog.title}</Typography></Link></ListItem>
        ))}
      </List>
    </div>
  )

}

export default BlogList
