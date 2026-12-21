import { useUsers } from '../hooks/useUsers'

import { Link } from 'react-router-dom'
import { Table, TableHead, TableBody, TableRow, TableCell, Typography } from '@mui/material'

const UserList = () => {

  const { users, isPending } = useUsers()

  if (isPending) return null

  return (
    <>
      <Typography variant='h5' sx={{ fontWeight: 600 }}>Users</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell component="th">Name</TableCell>
            <TableCell component="th">Username</TableCell>
            <TableCell component="th">Blogs Created</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(users.map(user => (
            <TableRow key={user.id}>
              <TableCell><Link to={`/users/${user.id}`}>{user.name}</Link></TableCell>
              <TableCell>{user.username}</TableCell>
              <TableCell>{user.blogs.length}</TableCell>
            </TableRow>
          )))}
        </TableBody>
      </Table>
    </>
  )
}

export default UserList
