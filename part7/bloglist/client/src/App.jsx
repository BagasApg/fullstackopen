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
import User from './components/User'
import Alert from './components/Alert'

import blogService from './services/blogs'
import loginService from './services/login'

import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'
import CreateForm from './components/CreateForm'
import UserList from './components/UserList'

import './style.css'
import ErrorBoundary from './components/ErrorHandling'

import { useBlogs } from './hooks/useBlogs'

import { useAuth } from './AuthContext'

const App = () => {
  const { blogs } = useBlogs()

  const { user, logout } = useAuth()

  const noteFormRef = useRef()

  const navigate = useNavigate()

  const handleLogout = () => {
    try {

      logout()

      navigate('/')

      console.log('logged out!')
    } catch {
      console.log('you are logged out...?')
    }
  }

  const padding = {
    padding: 4,
  }

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs?.find(blog => blog.id === match.params.id)
    : null

  return (
    <Container>


      <AppBar position="static">
        <Toolbar>
          <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>Blog App</Typography>
          <Button color="inherit" component={Link} to="/">
            blogs
          </Button>
          <Button color="inherit" component={Link} to="/users">
            users
          </Button>
          {user &&
            <Button color="inherit" component={Link} to="/create">
              new blog
            </Button>
          }
          {user
            ?
            <Button color="inherit" onClick={handleLogout}>logout</Button>
            : <Button color="inherit" component={Link} to="/login">login</Button>
          }
        </Toolbar>
      </AppBar>

      <ErrorBoundary>
        <div style={{ paddingTop: '1.5em' }}>
          <Alert />
          <Routes>
            <Route path="/blogs/:id" element={
              <Blog user={user} blog={blog} />
            } />
            <Route path="/" element={
              <BlogList user={user} />
            } />
            <Route path="/login" element={

              <LoginForm />
            } />
            <Route path="/create" element={
              <CreateForm />
            } />
            <Route path='/users/:id' element={
              <User />
            } />
            <Route path="/users" element={
              <UserList />
            } />
            <Route path="*" element={<h2>404 - page not found :/</h2>} />
          </Routes>
        </div>

      </ErrorBoundary>

    </Container>
  )

}

export default App
