# ik ben muzikant

Community platform for musicians in the Netherlands and Belgium.
Next.js 16 (App Router) + Payload CMS 3 + MongoDB, hosted on Vercel.

## Requirements

- Node 22 (`.nvmrc`). Node 26 breaks the Payload CLI.
- pnpm 10 (`corepack enable`)
- Docker, for the local MongoDB

## Local setup

```sh
docker run -d --name ikbenmuzikant-mongo -p 27027:27027 mongo:8 --replSet rs0 --port 27027 --bind_ip_all
mongosh "mongodb://localhost:27027/?directConnection=true" --eval 'rs.initiate({_id:"rs0",members:[{_id:0,host:"localhost:27027"}]})'
cp .env.example .env
pnpm install
pnpm seed
pnpm dev
```

MongoDB runs as a single-node replica set so Payload transactions work locally,
just like on Atlas. Keep `replicaSet=rs0` in `DATABASE_URI`: the Payload Mongo
adapter only enables transactions when the connection string names a replica set.

`pnpm seed` creates the taxonomies. To add test accounts:

```sh
SEED_USERS="you@example.com:admin,friend@example.com" pnpm seed
```

Seeded accounts get a random password. Set your own via "wachtwoord vergeten".
The seed refuses to run against a database named `test`.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server on http://localhost:3000, admin on `/admin` |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Integration tests (access control) against a database ending in `-test` |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after schema changes |
| `pnpm generate:importmap` | Regenerate the Payload admin import map |
| `pnpm seed` | Taxonomies and optional test accounts |

Run the tests against a throwaway database:

```sh
DATABASE_URI="mongodb://localhost:27027/ikbenmuzikant-test?replicaSet=rs0" pnpm test
```

## Security notes

- Users are private (`read: isAdminOrSelf`). Profiles are public.
- Ownership fields (`follower`, `sender`, `author`, media `owner`) are set from
  the session on create; members cannot set them for someone else.
- Login lockout: 5 attempts, 10 minutes (Payload). Messages: 10 per member per hour.
- Configure Vercel Firewall rate limits on `/inloggen`, `/aanmelden`,
  `/wachtwoord-vergeten` and `/api/users/*` before launch.

## Environments

| Env | Database |
| --- | --- |
| Local | Docker Mongo, database `ikbenmuzikant-dev` |
| Preview | Atlas, database `ikbenmuzikant-preview` |
| Production | Atlas, database `ikbenmuzikant` |

Preview deployments must never use the production `DATABASE_URI`.
