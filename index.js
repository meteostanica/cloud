import { Elysia } from 'elysia'
import { CloudflareAdapter } from 'elysia/adapter/cloudflare-worker'

import routes from './routes'

new Elysia({
	adapter: CloudflareAdapter 
})
  .use(routes)
  .compile()
