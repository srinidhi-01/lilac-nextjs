# 🚀 QUICK START GUIDE

## Setup in 3 Commands

```bash
cd lilac-nextjs
npm install
npm run dev
```

Then open **http://localhost:3000**

---

## 📂 What You Got

**20 Files Total:**

### Core Config (4 files)
- `tailwind.config.js` — All custom colors, fonts, spacing
- `next.config.js` — Image optimization settings
- `postcss.config.js` — Tailwind processor
- `package.json` — Dependencies

### App Structure (3 files)
- `app/layout.jsx` — Root layout + metadata
- `app/page.jsx` — Main landing page (assembles all sections)
- `app/globals.css` — Tailwind directives

### Sections (9 components)
1. `components/sections/Hero.jsx` — Nav + arch image + headline
2. `components/sections/Fulfilling.jsx` — 50/50 split + "GET IN TOUCH"
3. `components/sections/Specialties.jsx` — 3 cards with circle images
4. `components/sections/Alone.jsx` — Lavender panel + "WORK WITH ME"
5. `components/sections/About.jsx` — "Hi, I'm Lilac" + overlapping circle
6. `components/sections/FAQs.jsx` — Accordion (icon LEFT)
7. `components/sections/Professional.jsx` — Accordion (icon RIGHT)
8. `components/sections/CTA.jsx` — Olive band + white button
9. `components/sections/Footer.jsx` — 3-col + legal bar

### Reusable UI (3 components)
- `components/ui/ArchImg.jsx` — Semicircular arch shape
- `components/ui/OutlineBtn.jsx` — Hover-state button
- `components/ui/TextLink.jsx` — Underlined uppercase link

---

## 🎨 Custom Tailwind Classes

Use these anywhere in your JSX:

### Colors
```jsx
bg-pageBg      // #F0EBE3 - warm cream
bg-cardBg      // #E8E4DF - card backgrounds
bg-profBg      // #E0DDD8 - professional section
bg-lavender    // #C9C1D5 - "alone" panel
bg-olive       // #7E7B42 - CTA band

text-headline  // #1E2A1E - all headlines
text-body      // #4A4A4A - body copy
text-dark      // #2C2C2C - nav, links

border-divider // #C5C0BA - horizontal rules
```

### Typography
```jsx
font-serif         // Georgia
tracking-cta       // 2.6px letter-spacing
```

### Special
```jsx
rounded-arch       // Semicircular arch shape
aspect-[3/4.2]    // Tall portrait ratio
```

---

## 🖼️ Swap Images

Replace Unsplash URLs with your own:

**Hero:** `components/sections/Hero.jsx` line 18
**Lifestyle:** `components/sections/Fulfilling.jsx` line 33
**Specialty cards:** `components/sections/Specialties.jsx` lines 7-27
**Portrait:** `components/sections/Alone.jsx` line 21
**About arch + circle:** `components/sections/About.jsx` lines 19, 31
**FAQ arch:** `components/sections/FAQs.jsx` line 26

---

## ✅ Pixel-Perfect Details

| Section | Key Detail |
|---------|-----------|
| Hero | Arch 42% width, margin-left 56px |
| Fulfilling | Horizontal rule **above** "GET IN TOUCH" |
| Alone | "WORK WITH ME" on **separate cream strip**, right-aligned |
| About | Circle overlaps arch bottom-right, 260px diameter |
| FAQs | Toggle icon on **LEFT** of question |
| Professional | Toggle icon on **RIGHT** (different layout) |
| FAQs | 3rd item open by default |

---

## 🛠️ Common Tasks

### Add a new section
1. Create `components/sections/YourSection.jsx`
2. Import in `app/page.jsx`
3. Add between other sections

### Change colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Deploy
```bash
npm run build
```
Then deploy the `.next` folder to Vercel, Netlify, or any Node.js host.

---

## 📦 Build Output

- **Production build:** `npm run build`
- **Start production:** `npm start`
- **Static export:** Add `output: 'export'` to `next.config.js`

---

## 🐛 Troubleshooting

**Images not loading?**
- Check `next.config.js` → `remotePatterns`
- Add your image domain

**Styles not applying?**
- Verify `globals.css` imported in `layout.jsx`
- Check Tailwind content paths in config

**Build errors?**
- Run `npm install` again
- Delete `.next` folder and rebuild

---

**Ready to ship! 🎉**
