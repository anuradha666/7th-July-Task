import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RecordsPage } from '@/pages/RecordsPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RecordsPage />
  </StrictMode>,
)
