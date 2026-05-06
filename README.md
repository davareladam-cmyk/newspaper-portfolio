# The Daily Portfolio — Newspaper-Inspired Portfolio

A newspaper-inspired professional portfolio website built with **Next.js 14 (App Router)**, treating your work like front-page news — bold mastheads, editorial column grids, ink-on-paper texture, and print typography.

## 🗞️ Design Concept

**"The Daily Portfolio"** — Classic broadsheet newspaper meets modern editorial web design. Think *The New York Times* layout discipline crossed with *Monocle* magazine refinement.

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS v3 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| next/font | Zero-FOUT Google Fonts |

## 🎨 Typography

| Font | Usage |
|---|---|
| Playfair Display | Masthead, headlines, display text |
| Libre Baskerville | Body copy, article text |
| IM Fell English | Bylines, captions, metadata |
| Courier Prime | Dates, code, datelines |
| DM Sans | UI elements, buttons, nav |

## 📐 Sections

1. **Masthead / Navbar** — Full editorial masthead → slim sticky nav on scroll
2. **Hero** — Front-page layout with lead story + sidebar
3. **About** — Developer profile with portrait + Fast Facts box
4. **Skills** — Classifieds-style skill columns with dot ratings
5. **Work** — Featured stories with tier system (featured/secondary/brief)
6. **Experience** — Timeline with animated SVG center rule
7. **Testimonials** — Letters to the Editor carousel
8. **Contact** — Telegram-style dispatch form
9. **Footer** — Full broadsheet footer

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd newspaper-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## ⚙️ Configuration

### Personal Data

Edit `lib/constants.ts` to update all personal information:

```ts
export const PERSONAL = {
  name: "Your Name",
  headline: "Your Headline",
  tagline: "Your tagline",
  // ...
}
```

### Contact Form

The contact form POSTs to `/app/api/contact/route.ts`. To enable email sending:

1. Install Resend: `npm install resend`
2. Add your API key to `.env.local`:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxx
   ```
3. Uncomment and configure the Resend integration in `app/api/contact/route.ts`

### Environment Variables

Create a `.env.local` file:

```env
# Email service (optional)
RESEND_API_KEY=your_resend_api_key

# Site URL (for sitemap)
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 🌙 Dark Mode

Dark mode is automatically detected from system preferences and can be toggled via the moon/sun icon in the navbar. The preference is persisted in `localStorage`.

Dark mode inverts to an ink-black broadsheet — `--paper` becomes `#121212`, `--ink` becomes `#e8e0d0`, preserving the editorial feel.

## ♿ Accessibility

- All animations respect `prefers-reduced-motion`
- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigable
- Color contrast meets WCAG AA standards

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The project is pre-configured for Vercel deployment with optimal settings.

### Other Platforms

```bash
npm run build
# Serve the .next directory with your preferred Node.js host
```

## 📁 Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Home page (composes all sections)
│   ├── globals.css         # CSS variables, paper texture, utilities
│   ├── sitemap.ts          # Auto-generated sitemap
│   ├── robots.ts           # Robots.txt
│   └── api/
│       └── contact/
│           └── route.ts    # Contact form API handler
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Cursor.tsx      # Custom ink cursor (desktop)
│   │   ├── DropCap.tsx
│   │   ├── PullQuote.tsx
│   │   ├── SectionFlag.tsx
│   │   └── ColumnRule.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   └── layout/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── PageTransition.tsx
├── lib/
│   ├── constants.ts        # All personal data
│   └── animations.ts       # Shared Framer Motion variants
└── public/
    └── images/             # Optimized WebP images
```

## 📝 License

MIT — feel free to use this as a template for your own portfolio.

---

*"All the code that's fit to ship."*
