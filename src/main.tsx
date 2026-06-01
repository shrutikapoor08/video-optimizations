import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { getRouter } from './router'
import './App.css'
import reportWebVitals from './reportWebVitals.ts'

const router = getRouter()

createRoot(document.getElementById('app')!).render(
  <RouterProvider router={router} />
)

reportWebVitals()
