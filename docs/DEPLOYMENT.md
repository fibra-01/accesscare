# Deployment

AccessCare is configured to build and deploy to GitHub Pages from the `main` branch.

## One-time repository setting

The repository owner must enable GitHub Pages and select GitHub Actions as the build/deployment source:

1. Open the repository's **Settings**.
2. In the left sidebar, open **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save if GitHub shows a Save button.

This is a repository-owner setting and cannot be enabled by a normal code commit. Until it is enabled, the deployment workflow can build the site but GitHub will reject the deployment step.

## Automatic deployment

After Pages is enabled, every push to `main` runs `.github/workflows/deploy.yml`. The workflow installs dependencies, builds the Vite site and publishes the `dist` directory.

The expected project URL is:

`https://fibra-01.github.io/accesscare/`

Allow a short time for the first deployment. Check the **Actions** tab and the **github-pages** environment for the actual published URL and deployment result.

## Local preview

```bash
npm install
npm run build
npm run preview
```

## Important

A successful static-site deployment does not create a backend. Community reports remain in the submitting browser's local storage. Do not describe this as a live shared reporting service until secure server-side storage, moderation and privacy controls exist.
