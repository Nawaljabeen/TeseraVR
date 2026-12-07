import type { AnyHandler } from 'msw'

// MSW request handlers, shared by the browser worker (dev) and the test server.
export const handlers: AnyHandler[] = []
