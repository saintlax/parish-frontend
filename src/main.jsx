import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom' // Ensure this is imported
import { router } from './App.jsx' // Note: This assumes you exported 'router' from App.jsx
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      {/* RouterProvider takes over the rendering. 
         It will render the 'element' defined in your router (usually RootLayout)
      */}
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)