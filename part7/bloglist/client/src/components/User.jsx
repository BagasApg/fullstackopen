import {
  Button,
  Typography
} from '@mui/material'

import {
  Link,
  useParams
} from "react-router-dom"

import { useUsers } from '../hooks/useUsers'

const User = () => {
  const id = useParams().id

  const { users, isPending } = useUsers()

  if (isPending) return null

  const user = users.find(u => u.id === id)

  if (!user) return (
    <>
      <h2>404 :/</h2>
      <h3>No user found</h3>
      <Button variant="contained" color="primary" component={Link} to='/users'>Back to users page</Button>

    </>
  )

  return (
    <>
      <Typography variant='h5' gutterBottom sx={{ fontWeight: 600 }}>{user.name}</Typography>
      <Typography variant='subtitle1' >Added blogs:</Typography>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </>
  )
}

export default User
