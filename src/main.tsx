import React from 'react'
import ReactDOM, { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './theme'
import './style.css'
import './styles/navigation.css'
import './styles/global-presence.css'
import './styles/footer.css'
import './styles/cinematic.css'
import './styles/theme.css'
import './styles/media.css'
import './styles/advanced.css'
import './styles/stack.css'
import './styles/lab.css'
import './styles/simulations.css'
import './styles/experiences.css'
import './styles/hero.css'
import './styles/home.css'
import './styles/brief.css'
import './styles/estimator.css'
import './styles/assistant.css'
import './styles/platform.css'
import './styles/next.css'
import './styles/opportunity.css'
import './styles/motion-system.css'
import './styles/portfolio.css'
import './styles/motion-advanced.css'
import './styles/content-audit.css'

const rootElement = document.getElementById('root')!
const app = <React.StrictMode><ThemeProvider><BrowserRouter><App /></BrowserRouter></ThemeProvider></React.StrictMode>
if (import.meta.env.PROD && rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  ReactDOM.createRoot(rootElement).render(app)
}
