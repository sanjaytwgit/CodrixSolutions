## Codrix Solutions — Next.js Website

A clean, animated, fully responsive marketing site for Codrix Solutions built with Next.js (App Router), Tailwind CSS, and Framer Motion.

### Features
- **Sections**: Hero (CTA), About Us (mission & vision), Services, Join the Team, Contact Form (no backend).
- **Design**: Dark theme with Codrix blues, minimal layout, glassy cards, soft glows.
- **Responsive**: Mobile-first, optimized for multiple viewports.
- **Animations**: Framer Motion entrance, hover glows, subtle transitions.

### Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**

### Getting Started
1. Install:
   ```bash
   npm install
   ```
2. Dev:
   ```bash
   npm run dev
   ```
3. Build:
   ```bash
   npm run build && npm start
   ```

### Structure
- `app/layout.tsx`: Global shell with `Navbar` and `Footer`.
- `app/page.tsx`: Assembles Hero, About, Services, Join, Contact.
- `components/*`: UI components per section.
- `app/globals.css`: Theme, utilities, and visual effects.
- `public/*`: Favicon (SVG) and any OG images.

### Customization
- **Brand Colors**: Edit `tailwind.config.ts` under `theme.extend.colors.codrix`.
- **Copy**: Update text in components (`Hero`, `About`, `Services`, `Join`, `Contact`).
- **Join Link**: Replace onboarding URL in `components/Join.tsx`.
- **SEO**: Update `metadata` in `app/layout.tsx` and add an OG image under `public/`.
- **Analytics**: Add your provider in `app/layout.tsx`.

### Deployment
- **Vercel**:
  - Push to Git.
  - Import repository in Vercel.
  - Framework: Next.js.
  - Build command: `npm run build`.
  - Output: `.next`.
- **Static Assets**: Ensure `public/favicon.svg` and any OG images are present.

### Notes
- Contact form is frontend-only for demo. Integrate a service (e.g., Formspree, Vercel Forms, custom API) for production.
- Animations are tuned for performance; adjust durations/easings in components.

### License
All rights reserved © Codrix Solutions.


