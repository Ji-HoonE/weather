import './global.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Providers } from './providers'
import { queryClient } from '../shared/api/query-client'
import { router } from './router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers router={router} client={queryClient} />
  </StrictMode>,
)
