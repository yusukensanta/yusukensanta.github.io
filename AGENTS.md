# Agent instructions

Static Astro portfolio site, deployed to GitHub Pages.

## Verify changes locally

Pull requests do not run the tests or the build. `.github/workflows/sync-and-deploy.yml`
runs them only on `main`, just before deploying, and it never runs `pnpm check`.
Run everything locally before merging any change:

```sh
pnpm install --frozen-lockfile && pnpm test && pnpm check && pnpm build
```

A fresh checkout has no project data. To build the project pages too, copy the
samples first (the copies are git-ignored):

```sh
cp -r src/content/projects.sample/. src/content/projects/
```

## Dependabot pull requests

Nobody has run these locally, so check out the branch and run the commands above
before merging:

```sh
gh pr checkout <number>
```

Merging to `main` deploys the site.
