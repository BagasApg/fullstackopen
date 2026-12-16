import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import styled from 'styled-components'

import { useBlogs } from '../hooks/useBlogs'
import { useNotification } from '../NotificationContext'

const Input = styled.input`
  padding: 0.75em 1em;
margin-bottom: 1em;
outline: none;

&:hover {
background-color: #eeeeee;
}
`

const Button = styled.button`
border: none;
background-color: #1876d2;
color: white;
padding: 0.5em 1em;
font-size: 1em;
border-radius: 4px
`

const CreateForm = () => {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const { addBlog } = useBlogs()

  const { handleCallAlert } = useNotification()

  const navigate = useNavigate()

  const handleAddBlog = (event) => {
    event.preventDefault()
    console.log('masuk!')
    const newBlog = {
      title,
      author,
      url
    }

    addBlog(newBlog)

    navigate('/')

    handleCallAlert('success', `Blog with title of '${title}' by ${author} added!`, 5000)

    setTitle('')
    setAuthor('')
    setUrl('')

  }

  return (
    <div>
      <h2>Create new</h2>
      <form onSubmit={handleAddBlog}>
        <div>
          <Input placeholder="Title" type="text" name="title" value={title} onChange={event => setTitle(event.target.value)} />
        </div>
        <div>
          <Input placeholder="Author" type="text" name="author" value={author} onChange={event => setAuthor(event.target.value)} />
        </div>
        <div>
          <Input placeholder="URL" type="text" name="url" value={url} onChange={event => setUrl(event.target.value)} />
        </div>
        <Button type="submit">Create</Button>
      </form>
    </div>
  )
}

export default CreateForm
