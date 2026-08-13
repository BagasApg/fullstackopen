import { useState } from 'react'

const CreateForm = ({ createBlog }) => {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()

    createNote({
      title, author, url
    })

    setTitle('')
    setAuthor('')
    setUrl('')

  }

  return (
    <div>
      <h2>Create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <label htmlFor="title">
            title:
            <input type="text" name="title" value={title} onChange={event => setTitle(event.target.value)} />
          </label>
        </div>
        <div>
          <label htmlFor="author">
            author:
            <input type="text" name="author" value={author} onChange={event => setAuthor(event.target.value)} />
          </label>
        </div>
        <div>
          <label htmlFor="url">
            url:
            <input type="text" name="url" value={url} onChange={event => setUrl(event.target.value)} />
          </label>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default CreateForm
