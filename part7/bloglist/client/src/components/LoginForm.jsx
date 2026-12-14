import { useState } from "react"

import { useNavigate } from "react-router-dom"

import styled from 'styled-components'

import blogService from '../services/blogs'
import loginService from '../services/login'

import { useNotification } from '../NotificationContext.jsx'

const Input = styled.input`
    border: none;
    border-bottom: 2px solid gray;
  padding: 0.75em 1em;
margin: 1em 0;
outline: none;

&:hover {
background-color: #eeeeee;
}

&:focus {
    border: none;
    border-bottom: 2px solid #1876d2;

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

const LoginForm = ({
  setUser
}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const { handleCallAlert } = useNotification()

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
      handleCallAlert('danger', 'wrong username or password', 5000)
    }
  }

  return (
    <div>
      <h2>log in to application</h2>
      <form onSubmit={handleLogin}>
        <div>
          <Input placeholder="Username" type="text" name="username" value={username} onChange={({ target }) => setUsername(target.value)} />
        </div>
        <div>

          <Input placeholder="Password" type="password" name="password" value={password} onChange={({ target }) => setPassword(target.value)} />
        </div>

        <Button type="submit">Login</Button>

      </form>
    </div>
  )
}
export default LoginForm
