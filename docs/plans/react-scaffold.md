# English Teacher Website Implementation Plan

> **For agentic workers:** Implement natively in this session, following the user's request to start building. Keep the work in reviewable slices and verify each deliverable.

**Goal:** Build the first responsive, polished public landing page for the online English teacher.

**Architecture:** Use Vite + React + TypeScript with one page composed from feature-local sections and typed content. Keep WhatsApp and Google Calendar as optional public configuration values; render honest fallback states until real destinations are provided.

**Tech Stack:** Vite, React, TypeScript, plain CSS, and Oxlint from the official React TypeScript starter.

**Spec:** `SPEC.md` and `CAPABILITY-MAP.md`.

## Global Constraints

- Modify only this English-teacher repository.
- Preserve the MIT license and Node `.gitignore`; update the generated README for this actual app.
- Use the palette in `SPEC.md` and the teacher portrait supplied by the user; do not modify the source photo's appearance.
- Take broad layout principles from the referenced websites; do not copy their text, branding, assets, or exact composition.
- Use facts from the provided teacher post and user, and do not invent credentials, pricing, testimonials, outcomes, or metrics.
- No authentication, backend, database, custom booking, or calendar API.
- Do not commit, push, publish, deploy, or alter remote settings.
- Dependency installation/network access still requires explicit approval.

## Review Focus

- Main calls to action work without missing phone or calendar values.
- Calendar fallback does not imply that appointments can be booked before a real schedule is configured.
- Image alt text, responsive crop, keyboard navigation, FAQ disclosures, and focus styles remain usable.
- Palette contrasts use only the combinations documented in the spec.

## Task 1: Scaffold the current Vite React TypeScript starter

**Files:** `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `index.html`

- [x] Add the official `react-ts` package/config baseline and `dev`, `build`, `lint`, and `preview` scripts.
- [x] Set the document language to Spanish and page metadata to a neutral English-teacher title.
- [x] Keep dependencies limited to React, React DOM, Vite, TypeScript, the React Vite plugin, required types, and the starter linter.
- [ ] Defer dependency installation and command verification until explicitly authorized.

## Task 2: Build the responsive landing page and content

**Files:** `src/app/main.tsx`, `src/app/App.tsx`, `src/features/public-presence/pages/HomePage.tsx`, feature section components, `src/content/site.ts`, `src/styles/tokens.css`, `src/styles/global.css`, `src/features/public-presence/landing-page.css`, `public/images/teacher-profile.png`, `README.md`

- [x] Compose the page sections from `SPEC.md`: navigation, hero, learning approach, services, goals, teacher introduction, availability, FAQ, and footer.
- [x] Use one supplied portrait in the hero; add an informative alt text and crop that keeps attention on the teacher.
- [x] Use semantic landmarks, a visible focus ring, responsive layouts, reduced-motion support, and native `<details>/<summary>` FAQ interactions.
- [x] Apply the post-derived CSS tokens and contrast-safe foreground/background combinations.
- [x] Use only confirmed details from the supplied promotional post/user; mark final bio/contact data as pending via config, not fake content.
- [x] Render a configured WhatsApp CTA or a non-interactive setup state; render a configured calendar embed/link or an explicit pending state.
- [x] Update README with project purpose, run commands, structure, and frontend-only integrations.

## Verification

After the user authorizes dependency installation, run `npm install`, `npm run lint`, and `npm run build`. The user did not request automated tests, so add/run none for this static UI increment. If installation remains unauthorized, report the exact checks that could not run.
