# Jaymeson Koh — Singapore portfolio

A static React and TypeScript portfolio for [blanklogic.github.io](https://blanklogic.github.io). Vite builds the root page and assets into dist. There is no analytics or contact backend.

## Development

Use Node.js 26 LTS and npm 12. Run the following from the repository root.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8080. Use the lockfile when installing from a clean checkout.

## Content and design

- Edit the opening, roles, project data, biography, tools and contact links in `src/components/sections/`. Keep the five filter choices aligned with the project categories. Link only to verified public work.
- Keep graduate availability consistent in Hero, Contact and the static search and Open Graph descriptions in `index.html`. The public résumé lives at `public/Jaymeson_Koh_Resume.pdf`.
- Section order and the skip target live in `src/pages/Index.tsx`. Update fragment links in `src/components/ui/navigation.tsx` alongside any section changes.
- Edit colour tokens, layout and responsive rules in `src/index.css`. Theme preference uses local storage when available.
- The penguin, orchid postage stamp and architectural line art live in `public/favicon.svg`, `public/singapore.svg` and `public/shophouses.svg`. Regenerate the 400px and 800px portrait WebPs from `src/assets/aboutPortrait.jpg` if the portrait changes.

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

## Dependency maintenance

Resolve direct packages to stable releases and refresh the lockfile together. Check peer ranges and review npm outdated before upgrading. React Is supplies the Recharts peer.

TypeScript 7 exceeds the supported peer range of typescript-eslint 8.79. Oxlint replaces its TypeScript checks with correctness rules and explicit checks for any, empty object types and require imports. ESLint uses Babel to parse TSX and checks core JavaScript, React Hooks and Fast Refresh. TypeScript checks declarations and references. Run both lint and type checks.

## Publishing

The workflow in `.github/workflows/deploy.yml` runs npm ci and npm run build on Node 26 and publishes dist on pushes to main or manual dispatch. Local previews do not publish changes.
