import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './core-concepts/embedding.css'
import App from './App.jsx'
import HelloWorld from './core-concepts/HelloWorld.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <>
   <HelloWorld />
  </>,
  // </StrictMode>
)
