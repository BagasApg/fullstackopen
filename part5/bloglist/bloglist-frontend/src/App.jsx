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

  const [alert, setAlert] = useState(null)

  const [currentSelected, setCurrentSelected] = useState(null)

  const noteFormRef = useRef()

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

  const switchSelectedBlog = (i) => {
    if (currentSelected === i) {
      return setCurrentSelected(null)
    }

    setCurrentSelected(i)

  }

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

  const handleLike = async (blog) => {
    const { id, user, title, author, url, likes } = blog

    const updatedBlog = {
      title, author, url,
      user: user.id,
      likes: likes + 1,
    }

    const returnedBlog = await blogService
      .update(id, updatedBlog)
    console.log(returnedBlog)

    returnedBlog.user = user

    setBlogs(blogs.map(blog => blog.id === id ? returnedBlog : blog))
  }

  const handleBlogCreate = async ({ title, author, url }) => {
    noteFormRef.current.toggleVisibility()

    const newBlog = {
      title,
      author,
      url
    }

    let returnedBlog = await blogService
      .create(newBlog)

    returnedBlog.user = user

    setBlogs(blogs.concat(returnedBlog))

    callAlert('success', `Blog with title of '${title}' by ${author} added!`, 5000)

  }

  const handleRemove = async (blog) => {
    const { id, title, author } = blog
    if (window.confirm(`Remove ${title} by ${author} ?`)) {

      await blogService.
        remove(id)

      setBlogs(blogs.filter(blog => blog.id !== id))
    }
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
    <Togglable ref={noteFormRef} buttonLabel='New Blog'>
      <CreateForm
        createBlog={handleBlogCreate} />
    </Togglable>
  )

  const blogList = () => (
    <div>

      <h2>blogs</h2>
      <p>{user.name} logged in <button onClick={handleLogout}>logout</button> </p>
      {createForm()}
      {([...blogs].sort((a, b) => b.likes - a.likes)).map((blog, i) => (<Blog user={user} handleLike={() => handleLike(blog)} handleSelected={switchSelectedBlog} handleRemove={() => handleRemove(blog)} selected={currentSelected} iteration={i} key={blog.id} blog={blog} />))}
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
