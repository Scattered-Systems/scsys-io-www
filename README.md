# scsys-io-www

[![License](https://img.shields.io/github/license/scattered-systems/scsys-io?style=for-the-badge&logo=github)](LICENSE)

The public company website for **Scattered-Systems, LLC**. It introduces the
ecosystem and the product direction for Proton and Reaction.

> Harmonizing compute. Distributing possibility.

## Stack

- **Next.js 16** (App Router, React 19, React Compiler)
- **Tailwind CSS v4** and **shadcn/ui** components
- **next-themes** with a light default
- **Bun** toolchain and **OpenNext** for Cloudflare Workers

## Develop

The pinned flake provides Node, Bun, Git and the Dagger CLI. Use `nix develop`
or run `direnv allow` once with Nix flakes enabled. Outside Nix, use the Node
version in `.node-version`, the Bun version in `package.json`, and Dagger 1.0.0 for containerized checks.

The direnv setup loads the flake, then the local dotenv files and
`.envrc.local`. To use the existing Vault helpers, set
`export SCSYS_LOAD_VAULT=1` in the ignored `.envrc.local`. Verification does not require a Vault profile or credentials.

```sh
bun install --frozen-lockfile
bun run hooks:install
bun run dev
```

The opt-in Git hooks check staged whitespace and run tests before commits, then
run `bun run verify` before pushes. An existing hooks path or active hook takes
precedence and can call the same commands.

| Command                          | Purpose                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------- |
| `bun run verify`                 | Lint, generate Next.js route types, type-check, test, and build                 |
| `bun run check:dagger`           | Run verification and the OpenNext build using the Dockerfile's pinned toolchain |
| `bun run cf:build`               | Build the Cloudflare Worker locally                                             |
| `bun run cf:preview -- --local`  | Serve the Worker with local bindings                                            |
| `bun run wrangler:typegen`       | Generate local Worker binding types                                             |
| `bun run shadcn:add <component>` | Add a component with the pinned shadcn CLI                                      |

Dagger uses a local OCI engine such as Docker. Its source allowlist covers the
build and test inputs. Tests cover the Journal mount, the main Worker domains,
and Worker-first handling for API and admin paths. GitHub runs validation when
a PR targeting `main` is marked ready for review, when a change reaches `main`,
and on manual dispatch. The container also builds on version-tag pushes.

## Structure

```
src/
├── app/                      # App Router (homepage, info routes, SEO, OG image)
├── components/
│   ├── site/                 # the design layer (navbar, footer, hero, article layout)
│   └── ui/                   # shadcn/ui primitives
├── lib/config/site.ts        # shared site copy and navigation
└── styles/globals.css        # Tailwind v4 entry + brand design system
```

Shared copy and navigation live in [`src/lib/config/site.ts`](src/lib/config/site.ts).
The homepage introduces the company. The [public pages](<src/app/(public)>) cover
a worked example at `/ecosystem`, product direction at `/products`, open design questions at `/research`, and the
company and contact details at `/about`.

## Cloudflare Worker

`wrangler.jsonc` is the Worker configuration. OpenNext generates the Worker
bundle and its static asset directory from the source. Cloudflare serves
fingerprinted Next.js assets with immutable caching via `public/_headers`.
Other static files use the platform's revalidation default. The Worker handles
`/api`, `/admin` and `/blog` before looking up static assets. API and admin
responses and the local Journal fallback use `private, no-store`.

Public configuration comes from `.env.example` and `wrangler.jsonc`.
`NEXT_PUBLIC_SITE_URL` sets the metadata origin. Set it in the build
environment for non-production builds. `NEXT_PUBLIC_BUILD_OUTPUT` and
`NEXT_PUBLIC_SUPABASE_URL` are optional build inputs. The reusable Turnstile
component takes the public `NEXT_PUBLIC_CF_TURNSTILE_SITE_KEY` only if enabled.
The site currently requires no Worker secrets. The existing Workers bindings
are `ASSETS`, `IMAGES`, `JOURNAL`, `WORKER_SELF_REFERENCE`, `NEXT_INC_CACHE_R2_BUCKET`,
and `KV`. Wrangler authentication for a separately approved release comes
from the operator's Cloudflare session or a scoped `CLOUDFLARE_API_TOKEN`.

GitHub's Cloudflare workflow builds locally. Cloudflare Workers Builds branch
controls are configured separately in the Cloudflare dashboard. Confirm the
production branch and disable unauthorized preview builds there. Use a
separately approved Wrangler release for deployment.

The multi-stage Dockerfile pins Node and Bun by image digest. It builds the
standalone Next.js server and runs it as a non-root user. Compose supplies
local runtime variables outside the image.

### Journal cutover

The corporate Worker keeps both Custom Domains. Only `scsys.io/blog` and its
`/blog/` descendants go to the same-account `scsys-io-blog` Worker through
the `JOURNAL` service binding. The original request carries the full path,
query and method. The Journal controls caching for these responses.

Keep `www.scsys.io`, `/blogger`, root assets, `/robots.txt` and `/sitemap.xml`
with the corporate site. Journal links use full-page navigation. The unindexed
fallback remains for requests served directly by Next.js.

Before merging, verify the intended standalone release is deployed in the same
account with its public snapshot and no direct routes. For local checks, set
`JOURNAL_ROOT` to the release checkout with its public `dist/` already built.
Disable Wrangler's local origin inference so each request keeps its test host.

```sh
bun run wrangler dev --local --ip 127.0.0.1 --port 8787 --infer-origin-from-routes=false \
  -c wrangler.jsonc -c "$JOURNAL_ROOT/wrangler.jsonc"
```

Send requests to `127.0.0.1:8787` with `Host: scsys.io`. Check `/blog`,
`/blog?source=check`, `/blog/`, a nested asset, `/blog/rss.xml` and
`/blog/sitemap.xml`. Confirm that `Host: www.scsys.io` still serves the
fallback. Repeat the host and sibling checks after deployment. To roll back,
restore the previous corporate Worker version with its original bindings.

### Containers

The container destination is `ghcr.io/scattered-systems/scsys-io-www`. Integration checks and version-tag pushes build the container without
logging into a registry or publishing it. The local Compose tag is `:local`.

Publishing is an explicit `Container` workflow dispatch on `main` with `publish`
enabled, after the owner has approved the private package and its access. The
workflow refuses to publish unless the existing GHCR package reports `private`
visibility and is linked to this repository. Missing, inaccessible, public, or
unlinked packages stop before registry login. Initial package creation and any
access changes require separate owner review; the workflow does not create
credentials or change permissions.

Confirm the organization's package-creation and default-inheritance settings,
the package's visibility and inherited/granular access, and this repository's
Actions access before enabling a publish. Repository visibility alone does not
establish package privacy. If additional Actions access is needed, request only
`Write` access for this repository, without adding users, teams, or repositories.

Only the publish job receives `packages: write` through the existing
`GITHUB_TOKEN`. Tags and minimal build provenance stay in GHCR. Container build
records, GitHub attestations, and shared build caches are not uploaded by this
workflow. No Docker Hub credentials are used.

## License

Licensed under the [Apache-2.0](LICENSE) license. © Scattered-Systems, LLC.
