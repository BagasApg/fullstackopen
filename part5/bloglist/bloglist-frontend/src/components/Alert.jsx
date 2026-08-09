
const Alert = ({ alert }) => {
  if (alert === null || alert.message === null) {
    return null
  }
  console.log(alert)

  return (
    <div className={alert.type}>
      {alert.message}
    </div>
  )
}

export default Alert
