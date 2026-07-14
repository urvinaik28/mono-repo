# MyApp — Full-Stack Monorepo

Built with **Turborepo** + **pnpm workspaces**.

## Structure

```
myapp/
├── apps/
│   ├── web/          # Next.js frontend (port 3000)
│   └── api/          # Express backend  (port 3001)
├── packages/
│   ├── ui/           # Shared React components
│   ├── config/       # Shared app config
│   └── types/        # Shared TypeScript types
├── turbo.json
└── pnpm-workspace.yaml
```

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Copy env file
cp .env.example .env

# 3. Run everything in dev mode
pnpm dev

# 4. Or run individually
pnpm --filter @myapp/web dev
pnpm --filter @myapp/api dev
```

## Commands

| Command        | Description                     |
| -------------- | ------------------------------- |
| `pnpm dev`     | Start all apps in dev mode      |
| `pnpm build`   | Build all apps & packages       |
| `pnpm lint`    | Lint all workspaces             |
| `pnpm test`    | Run all tests                   |

## Adding a new package

```bash
mkdir packages/my-lib
cd packages/my-lib
# create package.json with name "@myapp/my-lib"
```

Then reference it in any app:
```json
"dependencies": { "@myapp/my-lib": "workspace:*" }
```
