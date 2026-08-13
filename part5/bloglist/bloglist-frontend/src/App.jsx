import { useState, useEffect, useRef } from 'react'

import Togglable from './components/Togglable'

import Blog from './components/Blog'
import Alert from './components/Alert'

import blogService from './services/blogs'
import loginService from './services/login'

import LoginForm from './components/LoginForm'
import CreateForm from './components/CreateForm'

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

  const noteFromRef = useRef()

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

    noteFromRef.current.toggleVisibility()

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
    <LoginForm
      username={username}
      password={password}
      handleSubmit={handleLogin}
      handleUsernameChange={({ target }) => setUsername(target.value)}
      handlePasswordChange={({ target }) => setPassword(target.value)}

    />
  )

  const createForm = () => (
    <Togglable ref={noteFromRef} buttonLabel='New Blog'>
      <CreateForm
        handleSubmit={handleBlogCreate}

        handleTitleChange={({ target }) => setTitle(target.value)}
        handleAuthorChange={({ target }) => setAuthor(target.value)}
        handleUrlChange={({ target }) => setUrl(target.value)}
        title={title} author={author} url={url}
      >

      </CreateForm>
    </Togglable>
  )

  const blogList = () => (
    <div>

      <h2>blogs</h2>
      <p>{user.name} logged in <button onClick={handleLogout}>logout</button> </p>
      {createForm()}
      {blogs.map(blog => (<Blog key={blog.id} blog={blog} />))}
    </div>
  )

  return (
    <div>
      <Alert alert={alert}></Alert>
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
