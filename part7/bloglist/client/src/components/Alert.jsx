import { Alert as MuiAlert } from '@mui/material'

const Alert = ({ alert }) => {
  if (alert === null || alert.message === null) {
    return null
  }
  console.log(alert)

  return (
    <MuiAlert severity={alert.type}>{alert.message}</MuiAlert>
    // <div severity={alert.type}>
    //   {alert.message}
    // </div>
  )
}

export default Alert
