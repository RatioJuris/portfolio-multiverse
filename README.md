# Portfolio Multiverse — Isrg Rajan

A 12-style interactive UI/UX portfolio showcase for **Isrg Rajan** (Software Engineer, Entrepreneur, WordPress Core Contributor, and Founder of *Digital Pradesh* & *Sarthaq Future Federation*), built for client demonstrations and hosted at **`https://www1.digitalpradesh.com/`**.

## Included Design Systems (12 Styles)

| Style | Route | Aesthetic Focus |
| :--- | :--- | :--- |
| **Skeuomorphism** | `/skeuomorphism` | Stitched leather, brushed metal, ruled paper, physical switches |
| **Flat Design** | `/flat` | Pure 2D vector geometry, solid color blocks, zero shadows |
| **Material Design 3** | `/material` | Tonal surfaces, z-depth elevation, filter chips, FAB |
| **Neumorphism (Soft UI)** | `/neumorphism` | Monochromatic extruded & inset dual shadows, radial SVG rings |
| **Glassmorphism** | `/glassmorphism` | Frosted `backdrop-filter` panels, 1px specular borders |
| **Claymorphism** | `/claymorphism` | Puffy 3D rounded clay cards with dual inner highlights |
| **Neubrutalism** | `/neubrutalism` | Thick black borders, hard offset shadows, scrolling marquee |
| **Bento Grid** | `/bento-grid` | Asymmetric modular tiles, live IST clock, KPIs |
| **Spatial UI** | `/spatial-ui` | visionOS-inspired floating glass planes with 3D tilt |
| **Swiss Minimalism** | `/swiss-minimal` | International Typographic Style, strict grid, editorial contrast |
| **Aurora & Liquid Glass** | `/aurora-liquid` | Organic mesh gradients with refractive liquid-glass surfaces |
| **Retro Terminal UI** | `/retro-terminal` | Interactive CLI prompt, CRT scanlines, phosphor monochrome |

## Architecture & SEO

- **Zero-build static site** (`index.html`, `styles/*.html`, `assets/*`)—works both locally via `file://` and in production on Firebase Hosting / Nginx / Apache.
- **Canonical URLs & Schema.org JSON-LD** configured for `https://www1.digitalpradesh.com/` with `robots.txt` and `sitemap.xml`.
- **SEO-Enriched Fallback** (`fallback.html` / `404.html`) with `noindex, follow` and canonical link to `/`.
