import { createContext, useContext, useReducer } from 'react'

import blogService from './services/blogs.js'
import loginService from './services/login.js'

const AuthContext = createContext()

export default AuthContext

export const useAuth = () => useContext(AuthContext)

const reducer = (state, action) => {

  if (!action) return null

  if (action.type === 'login') {
    return {
      user: action.user
    }
  }

  if (action.type === 'logout') {
    return null
  }

  throw new Error(`unknown action : ${action.type}`)

}

const init = () => {

  const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')

  if (loggedUserJSON) {
    const user = JSON.parse(loggedUserJSON)

    blogService.setToken(user.token)

    return { user }
  }
}

export const AuthContextProvider = props => {
  const [state, dispatch] = useReducer(reducer, null, init)

  const login = async creds => {
    const user = await loginService.login(creds)

    window.localStorage.setItem(
      'loggedBlogAppUser', JSON.stringify(user)
    )

    blogService.setToken(user.token)

    dispatch({ type: 'login', user })

  }

  const logout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')

    dispatch({ type: 'logout' })
  }

  return (
    <AuthContext.Provider value={{ user: state?.user, login, logout }}>
      {props.children}
    </AuthContext.Provider>
  )
}
