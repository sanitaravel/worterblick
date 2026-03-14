import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { setSchemaOrg, generateWebSiteSchema } from './utils/seo'

if (typeof document !== 'undefined') {
  try {
    setSchemaOrg(generateWebSiteSchema());
  } catch (e) {
    // ignore
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
