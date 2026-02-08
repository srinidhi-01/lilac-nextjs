# 📂 COMPLETE FILE STRUCTURE

```
lilac-nextjs/
│
├── 📄 package.json              # Dependencies (Next.js 14, React 18, Tailwind 3.4)
├── 📄 package-lock.json         # (Auto-generated after npm install)
│
├── 📄 next.config.js            # Next.js configuration (image domains)
├── 📄 tailwind.config.js        # ⭐ Custom colors, fonts, spacing
├── 📄 postcss.config.js         # Tailwind CSS processor
├── 📄 jsconfig.json             # VS Code path aliases (@/components)
├── 📄 .gitignore                # Git ignore rules
│
├── 📄 README.md                 # Full documentation
├── 📄 QUICKSTART.md             # 3-command setup guide
│
├── 📁 app/                      # Next.js App Router
│   ├── 📄 layout.jsx            # Root layout + metadata
│   ├── 📄 page.jsx              # ⭐ Main landing page (assembles all sections)
│   └── 📄 globals.css           # Tailwind directives (@tailwind base...)
│
├── 📁 components/
│   │
│   ├── 📁 sections/             # ⭐ 9 PAGE SECTIONS (pixel-perfect)
│   │   ├── 📄 Hero.jsx          # Section 1: Nav + arch image + headline + CTA
│   │   ├── 📄 Fulfilling.jsx    # Section 2: 50/50 split + "GET IN TOUCH" link
│   │   ├── 📄 Specialties.jsx   # Section 3: 3 cards with circle images
│   │   ├── 📄 Alone.jsx         # Section 4: Lavender panel + "WORK WITH ME"
│   │   ├── 📄 About.jsx         # Section 5: "Hi I'm Lilac" + overlapping circle
│   │   ├── 📄 FAQs.jsx          # Section 6: Accordion (icon LEFT)
│   │   ├── 📄 Professional.jsx  # Section 7: Accordion (icon RIGHT)
│   │   ├── 📄 CTA.jsx           # Section 8: Olive band + white button
│   │   └── 📄 Footer.jsx        # Section 9: 3-column + legal bar
│   │
│   └── 📁 ui/                   # ⭐ REUSABLE COMPONENTS
│       ├── 📄 ArchImg.jsx       # Semicircular arch image container
│       ├── 📄 OutlineBtn.jsx    # CTA button with hover states
│       └── 📄 TextLink.jsx      # Underlined uppercase link
│
├── 📁 public/                   # (Optional) Put your images here
│   └── images/
│       ├── hero-arch.jpg
│       ├── lifestyle.jpg
│       └── ...
│
└── 📁 node_modules/             # (Auto-generated after npm install)
    └── ...
```

---

## 📊 FILE COUNT

| Type | Count | Purpose |
|------|-------|---------|
| **Config Files** | 5 | tailwind.config.js, next.config.js, etc. |
| **App Files** | 3 | layout.jsx, page.jsx, globals.css |
| **Section Components** | 9 | Hero, Fulfilling, Specialties, etc. |
| **UI Components** | 3 | ArchImg, OutlineBtn, TextLink |
| **Documentation** | 3 | README.md, QUICKSTART.md, this file |
| **Total** | **23 files** | Ready to download and run |

---

## 🚀 SETUP IN VS CODE (3 STEPS)

### Step 1: Download & Extract
1. Download the `lilac-nextjs` folder
2. Extract it to your desired location
3. Open in VS Code: `File > Open Folder` → select `lilac-nextjs`

### Step 2: Install Dependencies
Open VS Code terminal (`Ctrl + `` ` or View > Terminal`):

```bash
npm install
```

This will:
- Download Next.js, React, Tailwind CSS
- Create `node_modules/` folder (~200MB)
- Create `package-lock.json`
- Take 1-2 minutes

### Step 3: Run Development Server
```bash
npm run dev
```

You'll see:
```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

 ✓ Ready in 2.5s
```

Open **http://localhost:3000** in your browser 🎉

---

## 🎨 KEY FILES TO KNOW

### 1️⃣ `tailwind.config.js` — Design Tokens
```javascript
colors: {
  pageBg: '#F0EBE3',    // Use: bg-pageBg
  lavender: '#C9C1D5',  // Use: bg-lavender
  olive: '#7E7B42',     // Use: bg-olive
  // ... all custom colors
}
```

### 2️⃣ `app/page.jsx` — Main Landing Page
```jsx
import Hero from '@/components/sections/Hero';
import Fulfilling from '@/components/sections/Fulfilling';
// ... imports all 9 sections

export default function Home() {
  return (
    <main>
      <Hero />
      <Fulfilling />
      {/* ... all sections in order */}
    </main>
  );
}
```

### 3️⃣ `components/sections/` — All 9 Sections
Each section is a separate component:
- **Hero.jsx** — Navigation + arch image + headline
- **Fulfilling.jsx** — "Live a fulfilling life" with lifestyle image
- **Specialties.jsx** — 3 cards (Self-Esteem, Relationships, Burnout)
- **Alone.jsx** — Lavender panel with bullet list
- **About.jsx** — "Hi, I'm Lilac" with overlapping circle
- **FAQs.jsx** — Accordion with toggle icons on LEFT
- **Professional.jsx** — Accordion with toggle icons on RIGHT
- **CTA.jsx** — "Get started today" olive band
- **Footer.jsx** — 3-column footer + legal links

### 4️⃣ `components/ui/` — Reusable Components
- **ArchImg.jsx** — Creates the semicircular arch shape
- **OutlineBtn.jsx** — Styled button with hover effects
- **TextLink.jsx** — Underlined uppercase link with arrow

---

## 🖼️ REPLACING IMAGES

All images currently use Unsplash URLs. To use your own:

### Option 1: Keep Using URLs
Just replace the Unsplash URLs in each component with your own CDN URLs.

### Option 2: Use Local Images
1. Create `public/images/` folder
2. Add your images:
   ```
   public/
   └── images/
       ├── hero-arch.jpg
       ├── lifestyle.jpg
       ├── self-esteem.jpg
       └── ...
   ```
3. Update components:
   ```jsx
   // Before:
   src="https://images.unsplash.com/..."
   
   // After:
   src="/images/hero-arch.jpg"
   ```

**Image locations:**
- Hero arch: `components/sections/Hero.jsx` (line 18)
- Lifestyle: `components/sections/Fulfilling.jsx` (line 33)
- Specialty cards: `components/sections/Specialties.jsx` (lines 7-27)
- Portrait: `components/sections/Alone.jsx` (line 21)
- About: `components/sections/About.jsx` (lines 19, 31)
- FAQ: `components/sections/FAQs.jsx` (line 26)

---

## 🔧 COMMON VS CODE TASKS

### Edit Colors
Open `tailwind.config.js` → modify `theme.extend.colors`

### Add a New Section
1. Create `components/sections/YourSection.jsx`
2. Import in `app/page.jsx`
3. Add `<YourSection />` between other sections

### Change Fonts
Edit `tailwind.config.js` → `fontFamily.serif`

### Build for Production
```bash
npm run build    # Creates optimized production build
npm start        # Runs production server
```

---

## 📦 WHAT GETS INSTALLED (node_modules)

When you run `npm install`, you get:
- **next** (14.2.0) — ~50MB
- **react** + **react-dom** (18.3.0) — ~5MB
- **tailwindcss** (3.4.3) — ~20MB
- **autoprefixer** + **postcss** — ~10MB
- **All dependencies** — ~200MB total

**Don't commit `node_modules/`** — it's in `.gitignore` already.

---

## ✅ VERIFICATION CHECKLIST

After setup, verify everything works:

- [ ] `npm install` completed without errors
- [ ] `npm run dev` starts server
- [ ] http://localhost:3000 loads
- [ ] All 9 sections visible
- [ ] Hero arch image appears
- [ ] FAQ accordion toggles work
- [ ] Professional accordion toggles work
- [ ] Buttons hover states work
- [ ] "WORK WITH ME" link right-aligned
- [ ] Footer 3-column layout correct

---

## 🐛 TROUBLESHOOTING

### Error: "Cannot find module 'next'"
→ Run `npm install` again

### Port 3000 already in use
→ Use a different port: `npm run dev -- -p 3001`

### Images not loading
→ Check `next.config.js` → `remotePatterns` includes your domain

### Tailwind styles not applying
→ Verify `globals.css` has `@tailwind` directives
→ Check file is in `tailwind.config.js` content paths

### VS Code can't find imports
→ Check `jsconfig.json` exists
→ Restart VS Code

---

## 📚 HELPFUL VS CODE EXTENSIONS

Install these for better DX:

1. **Tailwind CSS IntelliSense** — Autocomplete for Tailwind classes
2. **ES7+ React/Redux/React-Native snippets** — Fast component creation
3. **Prettier** — Auto-format on save
4. **Simple React Snippets** — Quick imports

---

## 🎯 YOU'RE READY!

Download the folder, open in VS Code, run 3 commands, and you're live.

**Questions?** Check README.md or QUICKSTART.md

**Happy coding! 🚀**
