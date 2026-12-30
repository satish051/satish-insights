import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { RenderEngineProvider } from './context/RenderEngineContext.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <RenderEngineProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </RenderEngineProvider>
  </React.StrictMode>
)

// Built pages already contain their HTML; the development server starts empty
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
