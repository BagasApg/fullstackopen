import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Blog from './Blog'

const userCreds = {
  username: 'sakuta',
  name: 'Sakuta'
}

const blog = {
  title: 'The thing they said',
  author: 'Fredd',
  url: 'ttts.com',
  likes: 5,
  user: userCreds
}

test('Blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed', () => {
  render(<Blog blog={blog} />)

  const title = screen.getByText(`${blog.author}: ${blog.title}`)
  expect(title).toBeVisible()
  expect(screen.getByText(`likes ${blog.likes}`)).toBeVisible()

  const likeButton = screen.queryByRole('button', { name: 'Like' })
  expect(likeButton).toBeNull()
  const deleteButton = screen.queryByRole('button', { name: 'Delete' })
  expect(deleteButton).toBeNull()

})

describe('Authenticated users who are not the blog’s creator are shown only the like button', () => {
  test('if logged user IS the creator', () => {
    render(<Blog user={userCreds} blog={blog} />)

    const likeButton = screen.queryByRole('button', { name: 'Like' })
    expect(likeButton).toBeVisible()
    const deleteButton = screen.queryByRole('button', { name: 'Remove' })
    expect(deleteButton).toBeVisible()

  })
  test('and if logged user IS NOT the creator', () => {
    const otherUser = {
      username: 'nilou',
      name: 'Nilou'
    }
    render(<Blog user={otherUser} blog={blog} />)

    const likeButton = screen.queryByRole('button', { name: 'Like' })
    expect(likeButton).toBeVisible()
    const deleteButton = screen.queryByRole('button', { name: 'Remove' })
    expect(deleteButton).toBeNull()

  })
})

test('The blog’s creator is also shown the delete button', () => {
  render(<Blog user={userCreds} blog={blog} />)

  const deleteButton = screen.queryByRole('button', { name: 'Remove' })
  expect(deleteButton).toBeVisible()

})
