import Panel from './components/Panel'
import { CounterContextProvider } from './CounterContext'

const App = () => {
  return (

    <CounterContextProvider>

      <Panel />
    </CounterContextProvider>
  )

}

export default App
