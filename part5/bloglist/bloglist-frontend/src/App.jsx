import { useState, useEffect } from 'react'

import Blog from './components/Blog'
import Alert from './components/Alert'

import blogService from './services/blogs'
import loginService from './services/login'

import './style.css'

const App = () => {
  const [blogs, setBlogs] = useState([])

  const [username, setUsername] = useState([])
  const [password, setPassword] = useState([])
  const [user, setUser] = useState(null)

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const [alert, setAlert] = useState(null)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')

    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)

      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const callAlert = (type, message, timeout) => {
    setAlert({
      type,
      message
    })
    console.log('halo')
    setTimeout(() => {
      setAlert(null)
      console.log('don')
    }, timeout)
  }

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem(
        'loggedBlogAppUser', JSON.stringify(user)
      )
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      console.log('logged!')
    } catch {
      callAlert('danger', 'wrong username or password', 5000)
    }
  }

  const handleLogout = () => {
    event.preventDefault()

    try {
      window.localStorage.removeItem('loggedBlogAppUser')

      setUser(null)

      console.log('logged out!')
    } catch {
      console.log('you are logged out...?')
    }
  }

  const handleBlogCreate = async (event) => {
    event.preventDefault()

    const newBlog = {
      title,
      author,
      url
    }

    const returnedBlog = await blogService
      .create(newBlog)

    setBlogs(blogs.concat(returnedBlog))

    callAlert('success', `Blog with title of '${title}' by ${author} added!`, 5000)

    setTitle('')
    setAuthor('')
    setUrl('')

  }

  const loginForm = () => (
    <div>
      <h2>log in to application</h2>
      <Alert alert={alert}></Alert>
      <form onSubmit={handleLogin}>
        <div>
          <label for="username">
            username
            <input type="text" name="username" value={username} onChange={({ target }) => setUsername(target.value)} />
          </label>
        </div>
        <div>

          <label for="username">
            password
            <input type="text" name="password" value={password} onChange={({ target }) => setPassword(target.value)} />
          </label>
        </div>

        <button type="submit">login</button>

      </form>
    </div>
  )

  const createForm = () => (
    <div>
      <form onSubmit={handleBlogCreate}>
        <div>
          <label for="title">
            title:
            <input type="text" name="title" value={title} onChange={({ target }) => setTitle(target.value)} />
          </label>
        </div>
        <div>
          <label for="author">
            author:
            <input type="text" name="title" value={author} onChange={({ target }) => setAuthor(target.value)} />
          </label>
        </div>
        <div>
          <label for="url">
            url:
            <input type="text" name="title" value={url} onChange={({ target }) => setUrl(target.value)} />
          </label>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )

  const blogList = () => (
    <div>

      <h2>blogs</h2>
      <Alert alert={alert}></Alert>
      <p>{user.name} logged in <button onClick={handleLogout}>logout</button> </p>
      {createForm()}
      {blogs.map(blog => (<Blog key={blog.id} blog={blog} />))}
    </div>
  )

  return (
    <div>
      {!user && loginForm()}
      {user && (
        <div>
          {blogList()}
        </div>
      )}
    </div>
  )
}

export default App
