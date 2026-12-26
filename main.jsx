import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import App from './App.jsx'
import { TeamProvider } from './useTeam.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <TeamProvider>
      <App />
    </TeamProvider>
  </HashRouter>
)
