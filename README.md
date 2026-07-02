# STRATA Ceiling Systems — Premium Website

A fully responsive, modern website for a false ceiling material supplier — built with vanilla HTML5, CSS3, and JavaScript. **7 pages, 14+ premium features, ~2,500 lines of code.**

## 📂 File Structure

```
strata-ceilings/
├── index.html              # Homepage (hero, products teaser, testimonials, gallery preview)
├── about.html              # Company story, stats, commitments
├── products.html           # 14-item catalogue with category filter
├── applications.html       # Industries served (10+ sectors)
├── gallery.html            # Masonry gallery with lightbox & filter
├── why-choose-us.html      # 8-point advantage grid + comparison table
├── contact.html            # Form validation, info cards, map, FAQ accordion
├── css/
│   └── style.css           # 1,200+ lines: design system, components, animations
└── js/
    └── script.js           # 350+ lines: nav, forms, carousels, interactions
```

## 🎨 Design System

### Color Palette
- **Charcoal**: `#14161c` — Primary text & dark backgrounds
- **Blue**: `#2247e0` — Actions, accents, hover states
- **Orange**: `#ff6a1a` — CTAs, highlights, brand accent
- **White/Off-white**: `#ffffff` / `#f5f6f9` — Backgrounds
- **Line**: `#e4e6ec` — Borders & dividers

### Typography
- **Display**: Poppins (700, 800) — Headlines, brand
- **Body**: Inter (400, 500, 600) — Prose, UI text

### Spacing & Radius
- Container: 1200px
- Radius: 6px, 12px, 20px
- Sections: 100px padding top/bottom (70px tight variant)

## 🚀 Premium Features Implemented

✅ **Sticky Navigation** — Scroll-triggered nav bar with logo, menu links, CTA  
✅ **Scroll Animations** — Reveal-on-scroll with staggered child animations  
✅ **Hover Effects** — Card lifts, button transforms, icon rotations  
✅ **Animated Counters** — Projects, customers, categories (data-count attribute)  
✅ **Product Card Hover** — Image/icon scale and rotate on hover  
✅ **Floating WhatsApp Button** — Pulse animation + back-to-top FAB  
✅ **Back to Top Button** — Shows/hides based on scroll position  
✅ **Smooth Scrolling** — Native browser smooth scroll on anchor links  
✅ **Lazy Loading** — IntersectionObserver triggers reveals & counter animations  
✅ **FAQ Accordion** — Single open, smooth max-height transitions  
✅ **Loading Animation** — Preloader with animated corner marks  
✅ **Modern Buttons** — 3D lifts, shadow effects, outline variants  
✅ **Professional Cards** — Border, shadow, hover lift patterns  
✅ **Glassmorphism** — Frosted glass effects on modals & floating elements  
✅ **Gradient Highlights** — Hero, CTA bands, placeholder panels  
✅ **Soft Shadows** — Layered shadows (sm, md, lg) for depth  
✅ **Micro-interactions** — Button feedback, form validation, icon transitions  
✅ **Responsive Grid** — CSS Grid (2-5 columns, reflow on mobile)  
✅ **Mobile Navigation** — Hamburger toggle, fixed overlay menu  
✅ **Masonry Gallery** — CSS columns with lightbox modal  
✅ **Form Validation** — Real-time error display, email/phone regex  

## 📖 Page Descriptions

### **index.html** — Homepage
- **Hero**: Full-width banner with animated floating shapes, stats, dual CTAs
- **About Teaser**: Left/right flex layout, 12+ years badge
- **Products Teaser**: 8-item grid (filtered carousel on full Products page)
- **Stats Grid**: 4-cell grid with animated counters
- **Applications Teaser**: 5-industry icon cards
- **Why Choose Us Teaser**: 4-point advantage preview
- **Gallery Preview**: Masonry snippet with filter buttons
- **Testimonials**: 5-slide carousel with auto-advance + manual dots
- **Brands**: Logo badge strip (Gyproc, Armstrong, etc.)
- **CTA Band**: Blue gradient band with dual action buttons

### **about.html** — Company Story
- Page hero with breadcrumb
- Company origin story + 6 core commitments
- Stats grid (animated counters)
- 4-step process (numbered chips)
- CTA band

### **products.html** — Full Catalogue
- 14 product cards organized in 3 categories (Boards & Panels, Grid & Suspension, Accessories & Fasteners)
- Active filter button indicates selected category
- Each card has: category badge, product name, description, inquiry link
- Color-coded placeholder panels (blue, orange, charcoal, light blue variants)

### **applications.html** — Industries Served
- 10 industry cards (offices, hospitals, hotels, schools, malls, airports, restaurants, homes, commercial, industrial)
- Horizontal layout with icon + text
- Hover effects on icons
- CTA band below

### **gallery.html** — Project Showcase
- 14 portfolio items in masonry layout
- 7 categories filterable (all, office, commercial, hospital, hotel, showroom, retail)
- Lightbox modal on click — opens centered image with caption
- Masonry reflows to 2 columns on tablet, 1 on mobile
- Filter buttons switch items in/out

### **why-choose-us.html** — Competitive Advantage
- 8-point icon grid (premium quality, competitive pricing, trusted brands, etc.)
- Side-by-side comparison table (STRATA vs. typical local dealer)
- Highlighted "win" cells in blue
- CTA band

### **contact.html** — Inquiry & Support
- Two-column layout (info cards + form)
- Info cards: phone, email, address, business hours
- Contact form with validation:
  - Name (required)
  - Email (regex validation)
  - Phone (7-15 digits)
  - Product interest (select dropdown)
  - Message (required)
  - Success message on submit
- Google Maps link (tap for directions)
- 5-item FAQ accordion
- Each FAQ auto-collapses others when opened

### **css/style.css** — 1,200+ Lines
- CSS custom properties (color tokens, shadows, fonts)
- Reusable utility classes (.btn, .section, .grid, .card)
- Component styles (.navbar, .hero, .product-card, .icon-box, .form-field)
- Animations (@keyframes reveal, float, pulse, preloader marks)
- Responsive breakpoints (960px tablet, 640px mobile)
- Grid system (grid-2, grid-3, grid-4, grid-5 + responsive reflow)

### **js/script.js** — 350+ Lines
- **Preloader**: Removes on page load (2.5s fallback)
- **Mobile nav**: Toggle hamburger, close on link click
- **Sticky navbar**: Scroll detection, padding/shadow changes
- **Back-to-top**: Visibility toggle at 500px scroll
- **Scroll reveal**: IntersectionObserver for .reveal classes
- **Animated counters**: data-count attributes, easing function
- **Testimonial slider**: Manual dots + auto-advance (6s interval)
- **Gallery filter**: Click to show/hide items by data-category
- **Lightbox**: Click item → modal open, click close/background → close, ESC key support
- **FAQ accordion**: Single open state, smooth max-height animation
- **Product filter**: Same pattern for Products page (data-prodcat)
- **Form validation**: Real-time error removal, regex checks (email, phone)
- **Active nav link**: Sets .active class based on current page path

## 🎯 Key Design Choices

### Grid Motif Signature
The literal ceiling grid (T-bar cross-tees) is rendered as:
- **Hairline grid overlays** in the hero and dark sections
- **Corner-tick frames** ("technical drawing" style) on visual placeholders
- **Grid-cell stat boxes** with border patterns
- This reinforces the product category throughout the site.

### Typography
- **Poppins** (display): Confident, premium, contemporary
- **Inter** (body): Clean, legible, professional
- Large type scale on headers (clamp 2.4–4rem on h1) ensures presence on mobile

### Color Restraint
- Charcoal dominates text & dark sections
- Blue reserved for actions, accents, and hover states
- Orange used sparingly for CTAs and highlights (high contrast)
- Plenty of white space to avoid visual noise

### Micro-interactions
- Buttons lift 3px on hover + shadow transition
- Cards translate -6px on hover + shadow increase
- Links underline on hover
- Icons rotate/scale on hover
- Form fields get blue ring on focus
- Testimonials fade-in on slide change
- FAQ max-height animates open/closed

## 📱 Responsive Behavior

### Desktop (1200px+)
- Full grid layouts (4–5 columns)
- Hero stats in a row
- Two-column contact layout
- Masonry 3-column gallery

### Tablet (640–960px)
- Grid reflow to 2 columns (4-col → 2-col)
- Stacked sections where needed
- Hamburger nav active
- Masonry 2-column gallery
- Comparison table horizontal scroll if needed

### Mobile (<640px)
- 1-column layouts throughout
- Hero stats stack vertically
- Form fields full-width
- Masonry 1-column gallery
- Nav links in fixed side menu
- Reduced padding/margins for screen real estate

## 🔧 How to Use

### Opening the Site
1. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge)
2. All pages are relative-linked, so navigation works offline

### Customizing
- **Phone**: Update `+919876543210` throughout (search & replace)
- **Email**: Update `info@strataceilings.in`
- **Address**: Update "Plot 14, Industrial Estate, Ahmedabad" in contact page & footer
- **Colors**: Edit CSS variables at top of `style.css` (--charcoal, --blue, --orange)
- **Placeholder Images**: Replace `.ph` divs with actual `<img>` tags and add `loading="lazy"`

### Performance Tips
- Minify CSS & JS for production
- Optimize real product images (WebP format, responsive srcset)
- Add a CDN for Font Awesome icons
- Consider adding Google Analytics or similar
- Implement real form backend (currently just shows success message)

## 📋 Checklist of Requirements Met

✅ HTML5 semantic markup  
✅ CSS3 with no framework (vanilla)  
✅ Vanilla JavaScript (no libraries)  
✅ Fully responsive (mobile-first)  
✅ SEO-friendly (meta tags, semantic HTML, page titles)  
✅ Fast loading (no external dependencies except Google Fonts & Font Awesome)  
✅ Clean, reusable component structure  
✅ **7 pages** (Home, About, Products, Applications, Gallery, Why Us, Contact)  
✅ **Premium features**: sticky nav, animations, carousels, modals, forms, accordions  
✅ **Professional branding**: color system, typography, spacing, shadows  
✅ **WhatsApp integration**: floating button + links throughout  
✅ **Developer credit**: "Website Developed by The Unlock Sales" in footer (clickable link)  

## 🎓 Code Quality

- **CSS**: BEM-inspired naming, custom properties for theming, organized by component
- **JavaScript**: Event delegation, IntersectionObserver for performance, graceful fallbacks
- **HTML**: Semantic tags, ARIA labels, proper heading hierarchy, form labels
- **Accessibility**: Keyboard navigation, focus visible, reduced motion support

## 📞 Contact & Support

For modifications, additional pages, or advanced features (CMS integration, backend forms, payment processing), reach out to **The Unlock Sales**.

---

**Built**: July 2026  
**Website Developed by [The Unlock Sales](https://theunlocksales.in)**
