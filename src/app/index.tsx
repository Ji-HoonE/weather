import './global.css'
import './theme.css'
import { createRoot } from 'react-dom/client'
import { Providers } from './providers'
import { queryClient } from '@shared/api/query-client'
import { router } from './router'

createRoot(document.getElementById('root')!).render(
  <Providers router={router} client={queryClient} />
)
