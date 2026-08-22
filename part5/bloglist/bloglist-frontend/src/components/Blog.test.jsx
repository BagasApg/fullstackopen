import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Blog from './Blog'

const user = {
  username: 'sakuta',
  name: 'Sakuta'
}

const blog = {
  title: 'The thing they said',
  author: 'Fredd',
  url: 'ttts.com',
  likes: 5,
  user: user
}

render(<Blog blog={blog} user={user} iteration={0} selected={1} />)

test('blog renders the title and author ONLY', () => {
  const title = screen.getByText(blog.title, { exact: false })
  expect(title).toBeVisible()
  const author = screen.getByText(blog.author, { exact: false })
  expect(author).toBeVisible()
  const url = screen.getByText('ttts.com')
  expect(url).not.toBeVisible()
  const likes = screen.getByText('5', { exact: false })
  expect(likes).not.toBeVisible()
})

