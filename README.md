# Lilac Template - Next.js + Tailwind CSS

Pixel-perfect recreation of the Lilac Template landing page using Next.js 14 and Tailwind CSS.

## 🎯 Features

- **9 Fully-Responsive Sections**: Hero, Fulfilling Life, Specialties, Support, About, FAQs, Professional Background, CTA, Footer
- **Interactive Elements**: Working accordions with correct toggle states and icon placement
- **Exact Design Tokens**: Custom Tailwind config with all colors, fonts, and spacing from original video
- **Next.js 14 App Router**: Modern React Server Components architecture
- **Optimized Images**: Next.js Image component with proper loading

## 📁 Project Structure

```
lilac-nextjs/
├── app/
│   ├── layout.jsx          # Root layout with metadata
│   ├── page.jsx            # Main landing page
│   └── globals.css         # Tailwind directives
├── components/
│   ├── sections/           # All 9 page sections
│   │   ├── Hero.jsx
│   │   ├── Fulfilling.jsx
│   │   ├── Specialties.jsx
│   │   ├── Alone.jsx
│   │   ├── About.jsx
│   │   ├── FAQs.jsx
│   │   ├── Professional.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   └── ui/                 # Reusable components
│       ├── ArchImg.jsx     # Arch-shaped image container
│       ├── OutlineBtn.jsx  # CTA button with hover states
│       └── TextLink.jsx    # Underlined text links
├── tailwind.config.js      # Custom design tokens
├── next.config.js
├── postcss.config.js
└── package.json
```

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## 🎨 Design Tokens

All colors, fonts, and spacing are defined in `tailwind.config.js`:

**Colors**
- `pageBg`: #F0EBE3 (warm cream)
- `cardBg`: #E8E4DF (specialty cards)
- `profBg`: #E0DDD8 (professional background)
- `lavender`: #C9C1D5 (support section)
- `olive`: #7E7B42 (CTA band)
- `headline`: #1E2A1E (all headlines)
- `body`: #4A4A4A (body text)
- `dark`: #2C2C2C (nav, links)
- `divider`: #C5C0BA (horizontal rules)

**Typography**
- Font Family: Georgia, Times New Roman, serif
- Custom letter-spacing for CTAs: `2.6px`

**Custom Border Radius**
- `arch`: Creates the semicircular arch shape for images

## 🖼️ Replacing Images

Update image URLs in each section component. All images use Next.js `Image` component with proper optimization.

Current placeholder images are from Unsplash. Replace with your own assets:
- Hero arch: `components/sections/Hero.jsx`
- Lifestyle image: `components/sections/Fulfilling.jsx`
- Specialty cards: `components/sections/Specialties.jsx`
- Portrait: `components/sections/Alone.jsx`
- About section: `components/sections/About.jsx`
- FAQ arch: `components/sections/FAQs.jsx`

## ✅ Pixel-Perfect Details Matched

- Hero: Arch image left (42% width), centered headline right
- Fulfilling: Horizontal rule above "GET IN TOUCH" link (left-aligned)
- Specialties: 3 equal cards with circular images (240px)
- Alone: Lavender 50/50 split, "WORK WITH ME" on separate cream strip (right-aligned)
- About: Arch + overlapping circle image (bottom-right, 260px)
- FAQs: Toggle icon on LEFT of question text
- Professional: Toggle icon on RIGHT of question text (different from FAQs)
- CTA: Olive background with white outlined button
- Footer: 3-column layout with legal bar

## 📝 Notes

- All accordions use `'use client'` directive for client-side interactivity
- FAQ section loads with 3rd item open by default (matching original)
- Hover states on buttons and links with smooth transitions
- Fully responsive with `clamp()` for fluid typography
- Uses Next.js App Router (not Pages Router)

## 🛠️ Tech Stack

- **Next.js 14**: React framework with App Router
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **React 18**: UI library
- **next/image**: Optimized image component
