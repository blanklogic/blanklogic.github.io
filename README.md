# Jaymeson Koh — Portfolio

A static React and TypeScript portfolio for [blanklogic.github.io](https://blanklogic.github.io).

## Development

Use Node.js 26 LTS and npm 12. Run the following from the repository root.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8080. Use the lockfile when installing from a clean checkout.

## Verification

```sh
npm ls --all
npm outdated
npm run lint
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.node.json --noEmit
npm run build:dev
npm run build
npm run preview
```

Inspect the preview at 320, 390, 768 and 1440px in both themes. Check the skip link, mobile menu and Escape focus return, anchor positions, project filters, résumé links, contact links, copy feedback with and without permission, theme persistence and blocked storage. Confirm no horizontal overflow or console errors.

## Publishing

The workflow in `.github/workflows/deploy.yml` runs npm ci and npm run build on Node 26 and publishes dist on pushes to main or manual dispatch. Local previews do not publish changes.
