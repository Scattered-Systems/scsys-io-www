import type { CloudflareContext } from '@opennextjs/cloudflare';
// OpenNext generates this module during `bun run cf:build`.
import handler from './.open-next/worker.js';

type Env = CloudflareContext['env'] & {
  JOURNAL: { fetch(request: Request): Promise<Response> };
};

const worker = {
  fetch(request: Request, env: Env, ctx: CloudflareContext['ctx']) {
    const { hostname, pathname } = new URL(request.url);
    if (
      hostname === 'scsys.io' &&
      (pathname === '/blog' || pathname.startsWith('/blog/'))
    ) {
      return env.JOURNAL.fetch(request);
    }
    return handler.fetch(request, env, ctx);
  },
};

export default worker;
