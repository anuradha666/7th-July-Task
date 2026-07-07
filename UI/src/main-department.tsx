import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { DepartmentRegistrationPage } from '@/pages/DepartmentRegistrationPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DepartmentRegistrationPage />
  </StrictMode>,
)
