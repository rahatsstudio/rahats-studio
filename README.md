# RAHATS STUDIO

Creative Digital Experiences.

Portfolio website for **RAHATS STUDIO** built with React, TypeScript, Vite, and Tailwind CSS using a restrained Light Liquid Glass accent system on clean white surfaces.

## Configuration

### 1. Projects (`src/data/studioData.ts`)
- Update `PROJECTS` with real verified screenshots (`screenshotUrl`), deployment links (`liveDemoUrl`), and status (`'In Progress'` or `'Completed'`).
- Place local project screenshots in `public/assets/images/` (e.g. `public/assets/images/infinity-earning.png`) and set `screenshotUrl: '/assets/images/infinity-earning.png'`.

### 2. Contact Form & Social Links (`.env` or `src/data/studioData.ts`)
Because this site supports static hosting (such as GitHub Pages), form submissions use a configurable static form endpoint (for example, [Formspree](https://formspree.io)):

- Set `VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/your_form_id"` in your environment (or update `CONTACT_CONFIG.formEndpoint` in `src/data/studioData.ts`).
- Set `VITE_STUDIO_EMAIL`, `VITE_STUDIO_LINKEDIN`, `VITE_STUDIO_GITHUB`, and `VITE_STUDIO_FACEBOOK` with your verified studio links.
- When `formEndpoint` is empty, the contact form clearly notifies visitors that live form delivery is not active yet rather than showing a fake success message.

### 3. Availability Indicator (`src/data/studioData.ts`)
- Toggle `STUDIO_INFO.availableForWork` to `true` when you want the Hero availability indicator displayed.

## Local Development & Static Build

```bash
npm install
npm run dev
```

Build for static deployment (GitHub Pages):

```bash
npm run build
```
