import { createContext, useContext, useReducer } from 'react'

const NotificationContext = createContext()

export default NotificationContext

export const useNotification = () => useContext(NotificationContext)

const reducer = (state, action) => {
  if (!action) return null
  if (action.type === 'set_alert') {
    return {
      severity: action.severity,
      message: action.message
    }
  }

  throw new Error('unknown action : ' + action.type)
}

export const NotificationContextProvider = props => {
  const [state, dispatch] = useReducer(reducer, null)


  const handleCallAlert = (type, message, timeout) => {
    dispatch({
      type: 'set_alert',
      severity: type,
      message: message
    })
    setTimeout(() => {
      dispatch({
        type: 'set_alert',
        severity: null,
        message: null
      })
      console.log('don')
    }, timeout)
  }


  return (
    <NotificationContext.Provider value={{ state, handleCallAlert }} >
      {props.children}
    </NotificationContext.Provider>
  )

}
