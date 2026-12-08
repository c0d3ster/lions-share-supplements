<p align="center">
  <img src="public/lion-logo.svg" alt="Lion's Share Supplements" width="200" />
</p>

<h1 align="center">Lion's Share Supplements</h1>

<p align="center">
  Four blends, dosed to the numbers used in real research.<br />
  <a href="https://lions-share-supplements.com">lions-share-supplements.com</a>
</p>

Most supplement labels are a guessing game: proprietary blends that hide the numbers, doses too small to do anything, ingredients picked for the label instead of the results. Lion's Share publishes every dose next to the research behind it. This repo is the brand site, the `/research` pages printed on every jar, the waitlist, and later the store.

| Blend     | Time | Anchor      | Flavor                   |
| --------- | ---- | ----------- | ------------------------ |
| Drive     | AM   | Tongkat ali | Caramel Mocha            |
| Recover   | PM   | Ashwagandha | Chocolate Covered Cherry |
| Cognition | AM   | Lion's mane | Double Chocolate         |
| Guardian  | PM   | Reishi      | Very Vanilla             |

## Project docs

- **PRD:** [`docs/prd/lions-share-website.md`](docs/prd/lions-share-website.md) covers the phases (brand site, ready to sell, store, growth) and the milestones.
- **Design:** [design canvas](https://claude.ai/artifact/LwwSmCLdt2zENeM78MJ7XD) with the Home, Research and Drive pages. It's the source of truth for layout, copy, colors and type.

`/research` and `/research/<blend>` are printed on the labels, so those URLs are permanent.

## Stack

Next.js (App Router), TypeScript in strict mode, Tailwind CSS, GraphQL with Apollo, Drizzle on Postgres, Clerk for auth, Resend for email and Stripe for payments. Built from [`c0d3ster/nextjs-graphql-template`](https://github.com/c0d3ster/nextjs-graphql-template).

## Getting started

Requires Node 20+ and pnpm.

```bash
pnpm install
```

Create `.env.local` (git-ignored) with your keys:

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/lions_share

# Clerk: https://clerk.com → Dashboard → API Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# Resend: waitlist confirmations and the launch code
RESEND_API_KEY=re_...
SUPPORT_EMAIL=hello@lions-share-supplements.com

# Stripe, test mode (not used until the store phase)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...
```

Run the migrations, then start the dev server:

```bash
pnpm db:migrate
pnpm dev
```

## Scripts

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `pnpm dev`         | Dev server with GraphQL codegen in watch mode |
| `pnpm build`       | Production build                              |
| `pnpm test`        | Unit tests (Vitest)                           |
| `pnpm test:e2e`    | End-to-end tests (Playwright)                 |
| `pnpm lint`        | ESLint                                        |
| `pnpm check:types` | TypeScript check                              |
| `pnpm db:generate` | Generate a migration from the Drizzle models  |
| `pnpm db:migrate`  | Apply migrations                              |
| `pnpm db:studio`   | Open Drizzle Studio                           |
| `pnpm codegen`     | Regenerate GraphQL types                      |

## Contributing

`main` is protected, so changes go through a pull request. Branches are named `<type>/<short-description>` using the commit types (`feat`, `fix`, `perf`, `chore`, `docs`, `refactor`, `test`), and commit messages follow Conventional Commits, which commitlint checks.

## Brand assets

The logo mark is [`public/lion-logo.svg`](public/lion-logo.svg). The favicons, touch icon and Android icons in `public/` are drawn from it with heavier lines so they stay readable at small sizes.

## Disclaimer

These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.
