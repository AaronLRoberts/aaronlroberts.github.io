# Portfolio

Aaron Roberts' portfolio site. Vite + React + Tailwind + shadcn/ui. Content is hand-curated in `src/data/portfolio.ts`.

## Local dev

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to ./dist
npm test         # vitest smoke tests
```

## Hosting on GitHub Pages

The portfolio is a static SPA, so GitHub Pages handles it natively. The workflow at `.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`.

### One-time setup

1. **Create a public repo on GitHub.**
   - For a user site at `https://<username>.github.io/`, name the repo `<username>.github.io`. No Vite config changes needed.
   - For a project site at `https://<username>.github.io/<repo>/`, name the repo whatever you like (e.g. `portfolio`) and set `base: '/<repo>/'` in `vite.config.ts`.

2. **Push this folder as the repo's contents.** From inside `portfolio/`:
   ```bash
   git init -b main
   git add -A
   git commit -m "Initial portfolio site"
   git remote add origin git@github.com:<username>/<repo>.git
   git push -u origin main
   ```

3. **Enable Pages.** In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

4. **Wait for the workflow to finish.** First run takes ~2 minutes. Subsequent pushes auto-deploy.

### Custom domain (optional)

Drop a `CNAME` file at the repo root containing your domain (e.g. `aaronroberts.com`) and configure DNS:
- Apex domain → `A` records to GitHub's Pages IPs (185.199.108.153, 109, 110, 111)
- Subdomain → `CNAME` to `<username>.github.io`

In **Settings → Pages**, set the custom domain and enable **Enforce HTTPS**.
