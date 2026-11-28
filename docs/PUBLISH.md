# Publishing SlotWeave

The interface is a static bundle: no server, no database and no database URL. Everything it needs is baked in at
build time, so both targets below only need the build command and the output directory.

## Push to GitHub

The repository has no remote yet, so start from a fresh history:

```sh
git init
git add .
git commit -m "SlotWeave: source-grounded slot scheduling on GenLayer"
git branch -M main
git remote add origin git@github.com:<your-account>/slotweave.git
git push -u origin main
```

If the repository already exists on GitHub, replace the last two lines with `git push -u origin main`.

Two GitHub Actions workflows ship with the repository:

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `.github/workflows/ci.yml` | every push and pull request | `npm ci`, Python contract tests, SDK tests, payload schema validation, `npx tsc --noEmit`, `npm run build` |
| `.github/workflows/pages.yml` | every push to `main` | builds and publishes `dist/` to GitHub Pages |

To serve the bundle from Pages, enable **Settings → Pages → Source: GitHub Actions** once. No environment variables
are required.

## Deploy to Vercel

Nothing in the application reads a database, a serverless function or a runtime environment variable: the contract
address is already baked into the bundle by `vite.config.ts` and `src/config/contracts.ts`.

### From the dashboard

1. Push the repository to GitHub, then import it at vercel.com (**Add New → Project**).
2. Leave the framework preset on **Vite**.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Root directory: leave blank.
6. **Environment Variables: leave empty.** Do not add a database URL, connection string or KV store — none exist and
   none are read. Add `VITE_SLOTWEAVE_ADDRESS` only if you want the bundle to target a different contract than the
   one recorded in `deployment.json`.

### From the CLI

```sh
npm i -g vercel
vercel login
vercel                          # first run: accept the defaults, Vite is detected automatically
vercel --prod                   # promotes the preview to production
```

Or answer the prompts explicitly on the first run:

```
Set up and deploy? Yes
Which scope? <your-account>
Link to existing project? No
Project name? slotweave
Directory where the code is located? ./
Want to modify these settings? No
```

The equivalent non-interactive command is:

```sh
vercel --yes --prod --build-env NODE_ENV=production
```

Local preview of exactly what Vercel will serve:

```sh
npm run build && npx serve dist
```

### Verifying the deployment

After either publish path, open the site and check the top bar: the **Contract** chip must read `0x57E4…a28C` and
the wallet chip must report `Chain 61999`. That is the whole smoke test — the bundle resolves its own target and
fails loudly when it cannot reach the contract.
