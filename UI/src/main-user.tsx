import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { UserRegistrationPage } from '@/pages/UserRegistrationPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserRegistrationPage />
  </StrictMode>,
)
