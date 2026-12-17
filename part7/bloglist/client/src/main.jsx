import ReactDOM from 'react-dom/client'
import App from './App'
import { BrowserRouter as Router } from 'react-router-dom'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { AuthContextProvider } from './AuthContext.jsx'
import { NotificationContextProvider } from './NotificationContext.jsx'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <AuthContextProvider>

      <NotificationContextProvider>
        <Router>
          <App />
        </Router>

      </NotificationContextProvider>
    </AuthContextProvider>

  </QueryClientProvider>
)
