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

test('blog renders the title and author ONLY', () => {
  render(<Blog blog={blog} user={userCreds} iteration={0} selected={1} />)


  const title = screen.getByText(blog.title, { exact: false })
  expect(title).toBeVisible()
  const author = screen.getByText(blog.author, { exact: false })
  expect(author).toBeVisible()

  const url = screen.getByText('ttts.com')
  expect(url).not.toBeVisible()
  const likes = screen.getByText('5', { exact: false })
  expect(likes).not.toBeVisible()
})

test('show button gets called correctly', async () => {
  const mockHandler = vi.fn()
  const user = userEvent.setup()

  render(<Blog blog={blog} user={userCreds} iteration={1} selected={0} handleSelected={mockHandler} />)

  const showButton = screen.getByText('Show')
  expect(showButton).toBeVisible()

  await user.click(showButton)

  expect(mockHandler.mock.calls).toHaveLength(1)

})
test('hide button gets called correctly', async () => {
  const mockHandler = vi.fn()
  const user = userEvent.setup()

  render(<Blog blog={blog} user={userCreds} iteration={0} selected={0} handleSelected={mockHandler} />)

  const hideButton = screen.getByText('Hide')
  expect(hideButton).toBeVisible()

  await user.click(hideButton)

  expect(mockHandler.mock.calls).toHaveLength(1)

})

test('blog renders all properties when toggled', async () => {
  const mockHandler = vi.fn()

  render(<Blog blog={blog} user={userCreds} iteration={0} selected={0} handleSelected={mockHandler} />)

  const user = userEvent.setup()

  const button = screen.getByText('Show')
  await user.click(button)

  expect(mockHandler.mock.calls).toHaveLength(1)

  const url = screen.getByText(blog.url)
  expect(url).toBeVisible()
  const likes = screen.getByText(blog.likes, { exact: false })
  expect(likes).toBeVisible()


})

test('if like button clicked twice, like handler is also called twice', async () => {
  const mockHandler = vi.fn()

  render(<Blog blog={blog} user={userCreds} iteration={0} selected={0} handleLike={mockHandler} />)

  const user = userEvent.setup()

  const likeButton = screen.getByText('Like')
  expect(likeButton).toBeVisible()

  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})
