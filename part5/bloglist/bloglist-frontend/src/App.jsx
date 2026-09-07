import { useState, useEffect, useRef } from 'react'

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'

import Togglable from './components/Togglable'

import Blog from './components/Blog'
import Alert from './components/Alert'

import blogService from './services/blogs'
import loginService from './services/login'

import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'
import CreateForm from './components/CreateForm'

import './style.css'

const App = () => {
  const [blogs, setBlogs] = useState([])

  const [user, setUser] = useState(null)

  const [alert, setAlert] = useState(null)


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


  const callAlert = (type, message, timeout) => {
    setAlert({
      type,
      message
    })
    setTimeout(() => {
      setAlert(null)
      console.log('don')
    }, timeout)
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

  const padding = {
    padding: 4,
  }

  return (
    <Router>
      <div>
        <Link style={padding} to="/">Blogs</Link>
        {user
          ? <button onClick={handleLogout}>logout</button>
          : <Link style={padding} to="/login">Log in</Link>
        }
      </div>
      <div>
        <Alert alert={alert}></Alert>
        <Routes>
          <Route path="/" element={
            <BlogList user={user} blogs={blogs} />
          } />
          <Route path="/login" element={

            <LoginForm
              setUser={setUser}
              callAlert={callAlert}
            />
          } />
        </Routes>
      </div>
    </Router>
  )

}

export default App
