# Copilot Instructions for fly-react (Next.js)

## Project Overview
- This is a Next.js project (see `README.md`), using React 19 and Next.js 15, bootstrapped with `create-next-app`.
- The main app code is in `src/`, with pages in `src/pages/` and components in `src/components/`.
- Styling is handled with Tailwind CSS (see `tailwindcss` in `package.json` and `postcss.config.mjs`).
- Static assets are in `public/`.

## Key Files & Structure
- `src/pages/` contains Next.js page routes (`index.tsx`, `_app.tsx`, `_document.tsx`).
- `src/components/` holds reusable React components (e.g., `LoginForm/`).
- `next.config.ts` customizes Next.js behavior if needed.
- `tsconfig.json` configures TypeScript.
- `postcss.config.mjs` and Tailwind setup for styling.

## Developer Workflows
- **Development:**
  - Start dev server: `npm run dev` (uses Next.js Turbopack for fast refresh)
- **Build:**
  - Production build: `npm run build`
  - Start production server: `npm run start`
- **Linting:**
  - Run linter: `npm run lint`
- **No explicit test scripts** are present; add tests as needed.

## Patterns & Conventions
- Use TypeScript for all source files (`.tsx`, `.ts`).
- Pages are defined in `src/pages/` and follow Next.js routing conventions.
- Components are colocated in their own folders under `src/components/`.
- Tailwind utility classes are used for styling in JSX/TSX files.
- Font optimization uses Next.js built-in font support (see `README.md`).

## Integration Points
- No custom API integrations or external services are defined by default.
- To add API routes, use `src/pages/api/` (see `hello.ts` for example).
- Static files (images, SVGs) are placed in `public/` and referenced via `/` URLs.

## Examples
- To add a new page: create a `.tsx` file in `src/pages/` (e.g., `about.tsx`).
- To add a new component: create a folder in `src/components/` and add an `index.tsx`.
- To use Tailwind: add classes directly to JSX elements.

## Special Notes
- No custom server or middleware is present by default.
- All configuration files are at the project root or in `fly-react/`.
- For deployment, see Vercel instructions in `README.md`.

---

**Update this file if you introduce new workflows, conventions, or architectural changes.**
