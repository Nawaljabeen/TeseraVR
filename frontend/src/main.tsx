import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/App'
import { env } from '@/config/env'
import '@/styles/globals.css'

async function enableMocking() {
  // `import.meta.env.DEV` is statically replaced, so the mock code is dropped from production builds.
  if (!import.meta.env.DEV || !env.enableMocks) return
  const { worker } = await import('@/mocks/browser')
  await worker.start({ onUnhandledFrame: 'bypass' })
}

void enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
