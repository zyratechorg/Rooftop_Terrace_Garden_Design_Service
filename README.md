# VERDANT TERRACE — Rooftop & Terrace Garden Architecture (2026 Generation)

**Verdant Terrace** is an award-level, 2026-generation multi-page web application designed for a luxury rooftop and terrace landscape architecture studio.

---

## 01. Brand & Design System

### Visual Core Direction: **“LIVING ARCHITECTURE”**
> **CONCRETE → STRUCTURE → PLANTS → WATER → LIGHT → LIFE**

### Primary Brand Palette
- **Primary Deep Forest**: `#173B2A`
- **Secondary Sage**: `#7D9B78`
- **Accent Warm Sand**: `#D8B982`
- **Light Theme**: Background `#F6F5EF`, Cards `#FFFFFF`, Text `#173B2A`
- **Dark Theme**: Background `#08140E`, Cards `#102219`, Text `#F1F4EA`

### Typography System
- **Headings**: Google Font `Cormorant Garamond` (Editorial, Architectural)
- **Body & UI**: Google Font `Manrope` (Clean, Modern UI)

---

## 02. Architecture & File Structure

```text
verdant-terrace/
│
├── index.html            [Home 1 - Hero, Before/After Slider, Spatial Bento, Styles, Plant Catalog, Irrigation Lab, Projects, Testimonials]
├── home2.html            [Home 2 - Split Screen Hero, Garden Explorer, Scroll Transformation, Interactive City Map]
├── about.html            [About - Our Story, Philosophy, 6-Step Timeline, Sustainability, Team Grid]
├── services.html         [Services - 9 Detailed Architectural Landscape Services]
├── garden-styles.html    [Garden Styles - 7 In-depth Botanical Architectural Styles & Specifications]
├── projects.html         [Projects - Portfolio with Smooth Category Filtering (Residential, Commercial, Rooftop, Balcony, Luxury)]
├── blog.html             [Blog - Editorial Grid with Reading Times & Featured Articles]
├── blog-single.html      [Blog Article - Full Editorial View with Pull Quotes & Author Profile]
├── contact.html          [Contact - Free Site Visit Booking Form with Real-time Validation]
├── login.html            [Login - Clean Minimal Auth Layout without Navbar/Footer/Theme Toggle]
├── register.html         [Register - Account Creation Form with Social Auth]
├── 404.html              [404 Page - Botanical Architectural Error State]
├── coming-soon.html      [Coming Soon - Launch Countdown & Waitlist Form]
│
├── assets/
│   ├── css/
│   │   ├── style.css     [Main CSS Tokens, Light/Dark Modes, Typography, Animations, Spatial Components]
│   │   └── rtl.css       [RTL-specific Overrides, Logical Property Tweaks & Left-Drawer Mechanics]
│   └── js/
│       └── main.js       [Theme Engine, RTL Engine, Before/After Drag Slider, Irrigation Lab Diagram, Interactive Map, Plant Filter, Mobile Drawer, Circular Progress Back-to-Top, Form Validator]
│
└── README.md             [Documentation]
```

---

## 03. Key Features & Innovations

1. **Zero Image Repetition**: Every single imagery URL across all 13 pages is strictly unique.
2. **Responsive Hamburger Drawer**: Transitions strictly at `1024px` and below with slide-in drawer.
3. **Persisted Dark / Light Mode**: Saves user preference in `localStorage`.
4. **Complete RTL Support**: Full `dir="rtl"` layout support with logical properties and left-sliding drawer.
5. **Interactive Before / After Slider**: Mouse & touch drag controls for rooftop transformation.
6. **Animated Irrigation Lab**: Interactive node diagram illustrating automated micro-drip networks.
7. **Interactive City Project Map**: Click pins for Chennai, Bengaluru, Hyderabad, Mumbai, and Delhi.
8. **Circular Back-To-Top**: Scroll progress indicator linked to window scroll depth.
