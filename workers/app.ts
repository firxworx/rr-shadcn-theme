import * as build from 'virtual:react-router/server-build'
import { createRequestHandler, RouterContextProvider } from 'react-router'

import { adapterContext } from '@/adapter.context'

// const build = await import('virtual:react-router/server-build')
const handler = createRequestHandler(build)

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    try {
      const context = new RouterContextProvider()
      context.set(adapterContext, {
        cloudflare: {
          env,
          ctx,
        },
      })
      return handler(request, context)
    } catch (error: unknown) {
      console.error(error)
      return new Response('Internal Server Error', { status: 500 })
    }
  },
} satisfies ExportedHandler<Env>
