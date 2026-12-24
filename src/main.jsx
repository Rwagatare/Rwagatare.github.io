import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// Hairline design layer (Iso-inspired); imported after App so it wins over component CSS
import './iso.css'
// What this site takes from Guild Lab: the scene, lines, light on what is current. Remove this line to see it without.
import './guild.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
