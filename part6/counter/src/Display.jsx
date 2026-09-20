import { useValues } from "./store"

const Display = () => {
  const { counter, changes } = useValues()

  return (
    <div>
      <div>{counter}</div>
      <div>{changes}</div>
    </div>
  )
}

export default Display
