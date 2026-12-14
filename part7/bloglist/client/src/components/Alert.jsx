import { Alert as MuiAlert } from '@mui/material'

import { useNotification } from '../NotificationContext'

const Alert = () => {

  const { state } = useNotification()

  const alert = state

  if (alert === null || alert.message === null) {
    return null
  }
  console.log(alert)

  return (
    <MuiAlert severity={alert.severity}>{alert.message}</MuiAlert>
  )
}

export default Alert
