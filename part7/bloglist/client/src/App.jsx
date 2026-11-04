import { useState, useEffect, useRef } from 'react'

import { BrowserRouter as Router, Routes, Route, Link, useMatch, useNavigate } from 'react-router-dom'

import { Container, AppBar, Toolbar, Button, Typography } from '@mui/material'

import styled from 'styled-components'

const Page = styled.div`
  padding: 1em;
`

const Navigation = styled.div`
  padding: 1em;
  background-color: blue;
`

const Footer = styled.div`
  padding: 1em;
  margin-top: 1em;
`
import Blog from './components/Blog'
import Alert from './components/Alert'

import blogService from './services/blogs'
import loginService from './services/login'

import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'
import CreateForm from './components/CreateForm'

import './style.css'
import ErrorBoundary from './components/ErrorHandling'

const App = () => {
  const [blogs, setBlogs] = useState([])

  const [user, setUser] = useState(null)

  const [alert, setAlert] = useState(null)

  const noteFormRef = useRef()

  const navigate = useNavigate()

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

      navigate('/')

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

    const newBlog = {
      title,
      author,
      url
    }

    let returnedBlog = await blogService
      .create(newBlog)

    returnedBlog.user = user

    setBlogs(blogs.concat(returnedBlog))

    navigate('/')

    callAlert('success', `Blog with title of '${title}' by ${author} added!`, 5000)

  }

  const handleRemove = async (blog) => {
    const { id, title, author } = blog
    if (window.confirm(`Remove ${title} by ${author} ?`)) {

      await blogService.
        remove(id)

      setBlogs(blogs.filter(blog => blog.id !== id))

      navigate('/')
    }
  }

  const padding = {
    padding: 4,
  }

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  return (
    <Container>


      <AppBar position="static">
        <Toolbar>
          <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>Blog App</Typography>
          <Button color="inherit" component={Link} to="/">
            Blogs
          </Button>
          {user &&
            <Button color="inherit" component={Link} to="/create">
              New blog
            </Button>
          }
          {user
            ?
            <Button color="inherit" onClick={handleLogout}>Log out</Button>
            : <Button color="inherit" component={Link} to="/login">Log in</Button>
          }
        </Toolbar>
      </AppBar>

      <ErrorBoundary>
        <div style={{ paddingTop: '1.5em' }}>
          <Alert alert={alert}></Alert>
          <Routes>
            <Route path="/blogs/:id" element={
              <Blog user={user} handleLike={() => handleLike(blog)} handleRemove={() => handleRemove(blog)} blog={blog} />
            } />
            <Route path="/" element={
              <BlogList user={user} blogs={blogs} />
            } />
            <Route path="/login" element={

              <LoginForm
                setUser={setUser}
                callAlert={callAlert}
              />
            } />
            <Route path="/create" element={
              <CreateForm createBlog={handleBlogCreate} />
            } />
            <Route path="*" element={<h2>404 - not found :/</h2>} />
          </Routes>
        </div>

      </ErrorBoundary>

    </Container>
  )

}

export default App
