import { useState, useEffect } from 'react'
import Blog from './components/Blog'

import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])

  const [username, setUsername] = useState([])
  const [password, setPassword] = useState([])
  const [user, setUser] = useState(null)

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
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem(
        'loggedBlogAppUser', JSON.stringify(user)
      )

      setUser(user)
      setUsername('')
      setPassword('')
      console.log('logged!')
    } catch {
      console.log('something went wrong...')
    }
  }

  const loginForm = () => (
    <div>
      <h2>log in to application</h2>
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

  const blogList = () => (
    <div>

      <h2>blogs</h2>
      <p>{user.name} logged in</p>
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
