import { useState } from "react"

import { useNavigate } from "react-router-dom"

import blogService from '../services/blogs'
import loginService from '../services/login'


const LoginForm = ({
  setUser,
  callAlert
}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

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

      navigate('/')

      console.log('logged!')
    } catch {
      callAlert('danger', 'wrong username or password', 5000)
    }
  }

  return (
    <div>
      <h2>log in to application</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            username
            <input type="text" name="username" value={username} onChange={({ target }) => setUsername(target.value)} />
          </label>
        </div>
        <div>

          <label>
            password
            <input type="password" name="password" value={password} onChange={({ target }) => setPassword(target.value)} />
          </label>
        </div>

        <button type="submit">login</button>

      </form>
    </div>
  )
}
export default LoginForm
