import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import CreateForm from './CreateForm'

test('blog creation works', async () => {
  const newBlog = {
    title: 'The thing they said',
    author: 'Fredd',
    url: 'ttts.com'
  }

  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(<CreateForm createBlog={createBlog} />)

  screen.debug()
  const titleInput = screen.getByLabelText('title:')
  const authorInput = screen.getByLabelText('author:')
  const urlInput = screen.getByLabelText('url:')

  const sendButton = screen.getByText('create')

  await user.type(titleInput, newBlog.title)
  await user.type(authorInput, newBlog.author)
  await user.type(urlInput, newBlog.url)

  await user.click(sendButton)

  expect(createBlog.mock.calls).toHaveLength(1)

  // expect
  expect(createBlog.mock.calls[0][0].title).toBe(newBlog.title)
  expect(createBlog.mock.calls[0][0].author).toBe(newBlog.author)
  expect(createBlog.mock.calls[0][0].url).toBe(newBlog.url)


})
