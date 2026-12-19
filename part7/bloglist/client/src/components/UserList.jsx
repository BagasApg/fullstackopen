import { useUsers } from '../hooks/useUsers'

import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material'

const UserList = () => {

  const { users, isPending } = useUsers()
  if (isPending) return null
  console.log(users)
  return (
    <>
      <h2>Users</h2>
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
              <TableCell>{user.name}</TableCell>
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
