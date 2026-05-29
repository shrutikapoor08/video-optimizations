import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { createRouter } from './router'
import reportWebVitals from './reportWebVitals.ts'

const router = createRouter()

createRoot(document.getElementById('app')!).render(
  <RouterProvider router={router} />
)

reportWebVitals()
