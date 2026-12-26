/**
 * Shared Portfolio Data & Style Registry for Isrg Rajan
 * Includes bespoke visual assets, career timeline, client services, and 12 UI styles.
 */

window.PORTFOLIO_DATA = {
  siteUrl: "https://www1.digitalpradesh.com",
  isLocalFile: window.location.protocol === "file:",
  getStyleUrl: function (id) {
    return this.isLocalFile ? "styles/" + id + ".html" : "/" + id;
  },
  getHubUrl: function () {
    return this.isLocalFile ? "../index.html" : "/";
  },
  person: {
    name: "Isrg Rajan",
    handle: "@isrgrajan",
    title: "Software Engineer, Entrepreneur & Digital Publisher",
    tagline: "Architecting resilient web systems, open-source tools, and independent digital media since 2011.",
    location: "New Delhi, India",
    education: "UG & PC in CS — Guru Gobind Singh Indraprastha University (GGSIPU)",
    website: "https://isrgrajan.com",
    socials: [
      { name: "X (Twitter)", handle: "@isrgrajan", url: "https://x.com/isrgrajan" },
      { name: "GitHub", handle: "@RatioJuris", url: "https://github.com/RatioJuris" },
      { name: "WordPress.org", handle: "@isrgrajan", url: "https://profiles.wordpress.org/isrgrajan" },
      { name: "Digital Pradesh", handle: "isrgrajan.com", url: "https://isrgrajan.com" },
      { name: "Sarthaq Federation", handle: "sarthaq.org", url: "https://sarthaq.org" }
    ],
    availability: "Available for Select Client & Advisory Engagements",
    portrait: "assets/images/portrait.jpg",
    backdrop: "assets/images/spatial-backdrop.jpg",
    bio: "Isrg Rajan is an Indian software engineer, entrepreneur, and digital publisher based in New Delhi. As the founder & editor of Digital Pradesh (isrgrajan.com) since 2011, and President of Sarthaq Future Federation, he bridges full-stack software engineering, WordPress core & plugin architecture, cybersecurity research, and civic digital publishing."
  },
  stats: [
    { label: "Years Publishing & Building", value: "14+" },
    { label: "Ventures & Orgs Led", value: "3+" },
    { label: "WordPress Ecosystem", value: "Core & Plugins" },
    { label: "Base", value: "New Delhi" }
  ],
  timeline: [
    { year: "2011–12", title: "Founded Digital Pradesh", detail: "Launched isrgrajan.com as an independent technology, policy, and education publication." },
    { year: "GGSIPU", title: "Computer Science Degrees", detail: "Completed undergraduate and postgraduate Computer Science studies in New Delhi." },
    { year: "Open Source", title: "WordPress Core & Plugins", detail: "Published WP Remove Category from Archive Title and contributed core Trac patches & translations." },
    { year: "Leadership", title: "Sarthaq Future Federation", detail: "Established as Founder, President & Director driving civic and educational initiatives." },
    { year: "Corporate", title: "Prajnabytes International", detail: "Registered Director delivering enterprise software engineering and web platforms." },
    { year: "Security", title: "Public Portal Disclosures", detail: "Assisted in resolving adware & security vulnerabilities on high-impact public portals like AIIMS Delhi." }
  ],
  services: [
    { title: "Full-Stack & CMS Architecture", desc: "High-availability web platforms, custom WordPress engineering, and scalable PHP/Java systems." },
    { title: "Digital Media & Publishing", desc: "End-to-end editorial platforms engineered for speed, SEO authority, and reader retention." },
    { title: "Security Audits & Remediation", desc: "Proactive vulnerability assessment, malware/adware cleanup, and infrastructure hardening." },
    { title: "Technical & Venture Advisory", desc: "Product strategy, corporate digital transformation, and open-source ecosystem guidance." }
  ],
  skills: [
    { name: "PHP & WordPress Architecture", level: 95, category: "Backend & CMS" },
    { name: "Java & Android Development", level: 88, category: "Mobile & Systems" },
    { name: "HTML5, CSS3 & Modern UI", level: 92, category: "Frontend" },
    { name: "Cybersecurity & Disclosure", level: 85, category: "Security" },
    { name: "Digital Media & Publishing", level: 96, category: "Media" },
    { name: "Technical Leadership", level: 90, category: "Strategy" }
  ],
  projects: [
    {
      id: "digital-pradesh",
      title: "Digital Pradesh",
      role: "Founder & Editor",
      period: "2011 – Present",
      url: "https://isrgrajan.com",
      tag: "Digital Media",
      image: "assets/images/digital-pradesh.jpg",
      metric: "14+ Yrs Live",
      stack: ["WordPress", "PHP", "Custom Editorial UI", "SEO"],
      summary: "Independent digital media and news publication covering technology, science, education, legal/regulatory updates, and public policy.",
      highlights: ["14+ years of continuous publication", "Custom WordPress performance engineering", "High-readership civic & tech journalism"]
    },
    {
      id: "sarthaq-federation",
      title: "Sarthaq Future Federation",
      role: "Founder, President & Director",
      period: "Ongoing",
      url: "https://sarthaq.org",
      tag: "Social Impact",
      image: "assets/images/sarthaq-impact.jpg",
      metric: "MCA Registered",
      stack: ["Civic Tech", "Governance", "Community"],
      summary: "Registered social and developmental organization focused on community upliftment, education, and sustainable civic initiatives.",
      highlights: ["MCA-registered leadership", "Community & educational programs", "Transparent digital governance"]
    },
    {
      id: "wp-plugins",
      title: "WordPress Core & Plugins",
      role: "Author & Core Contributor",
      period: "Open Source",
      url: "https://profiles.wordpress.org/isrgrajan",
      tag: "Open Source",
      image: "assets/images/wp-architecture.jpg",
      metric: "Core + Plugins",
      stack: ["PHP", "WordPress Core", "Trac", "i18n"],
      summary: "Creator of 'WP Remove Category from Archive Title' and contributor to WordPress Core Trac patches, performance fixes, and localization.",
      highlights: ["Published on WordPress.org", "Core PHP warning & perf patches", "Community translation contributor"]
    },
    {
      id: "prajnabytes",
      title: "Prajnabytes International",
      role: "Director",
      period: "Corporate",
      url: "#",
      tag: "Enterprise",
      image: "assets/images/spatial-backdrop.jpg",
      metric: "Enterprise",
      stack: ["Full-Stack", "Java", "Android", "Consulting"],
      summary: "Technology and digital solutions enterprise delivering software engineering, web platforms, and consulting services.",
      highlights: ["Full-stack web delivery", "Enterprise advisory", "MCA-registered entity"]
    },
    {
      id: "security-research",
      title: "Public Infrastructure Security",
      role: "Independent Security Researcher",
      period: "Advisory",
      url: "https://isrgrajan.com",
      tag: "Cybersecurity",
      image: "assets/images/cyber-security.jpg",
      metric: "AIIMS Disclosure",
      stack: ["AppSec", "Malware Analysis", "Responsible Disclosure"],
      summary: "Responsible vulnerability analysis and disclosure, including assisting with resolving adware issues on high-impact public portals like AIIMS Delhi.",
      highlights: ["Responsible disclosure", "Public-interest web hygiene", "Malware & adware remediation"]
    }
  ],
  styles: [
    {
      id: "skeuomorphism",
      name: "Skeuomorphism",
      file: "styles/skeuomorphism.html",
      category: "Tactile & Classic",
      bestFor: "Luxury brands, audio/music tools, heritage products, tactile craft",
      description: "Realistic physical textures (brushed metal, stitched leather, linen), beveled 3D controls, analog gauges, and framed photography."
    },
    {
      id: "flat",
      name: "Flat Design",
      file: "styles/flat.html",
      category: "Clean & Vector",
      bestFor: "SaaS startups, tech docs, agencies, fast-loading editorial sites",
      description: "Zero shadows or gradients—pure 2D geometry, bold solid color blocks, crisp masked imagery, and sharp typography."
    },
    {
      id: "material",
      name: "Material Design",
      file: "styles/material.html",
      category: "System & Elevation",
      bestFor: "Enterprise apps, Android/web products, dashboards, structured portals",
      description: "Google Material 3 tonal surfaces, z-depth elevation shadows, image-header cards, filter chips, and Floating Action Button."
    },
    {
      id: "neumorphism",
      name: "Neumorphism (Soft UI)",
      file: "styles/neumorphism.html",
      category: "Tactile & Classic",
      bestFor: "Smart home controls, fintech, wellness apps, minimalist hardware",
      description: "Monochromatic soft surfaces with opposing light/dark shadows, radial SVG rings, and inset image wells."
    },
    {
      id: "glassmorphism",
      name: "Glassmorphism",
      file: "styles/glassmorphism.html",
      category: "Modern & Depth",
      bestFor: "AI products, fintech, creative studios, modern SaaS landing pages",
      description: "Frosted translucent panels with backdrop blur, 1px specular borders, cursor glow, and layered visual depth."
    },
    {
      id: "claymorphism",
      name: "Claymorphism",
      file: "styles/claymorphism.html",
      category: "Playful & 3D",
      bestFor: "EdTech, consumer apps, Web3/creative agencies, friendly onboarding",
      description: "Puffy, ultra-rounded 3D clay shapes with dual inner highlights/shadows, playful imagery, and cheerful pastel palettes."
    },
    {
      id: "neubrutalism",
      name: "Neubrutalism",
      file: "styles/neubrutalism.html",
      category: "Bold & Editorial",
      bestFor: "Developer tools, indie makers, design studios, youth/media brands",
      description: "Thick black borders, hard zero-blur offset shadows, live ticker marquee, high-contrast acid accents, and raw zine energy."
    },
    {
      id: "bento-grid",
      name: "Bento Grid",
      file: "styles/bento-grid.html",
      category: "Modern & Depth",
      bestFor: "Personal portfolios, product showcases, SaaS feature overviews",
      description: "Apple-inspired modular asymmetric grid combining live IST clock, portrait tile, KPIs, and rich visual project tiles."
    },
    {
      id: "spatial-ui",
      name: "Spatial UI",
      file: "styles/spatial-ui.html",
      category: "Modern & Depth",
      bestFor: "Next-gen AR/VR, spatial computing, futuristic product showcases",
      description: "visionOS-inspired floating glass planes with mouse-reactive 3D perspective, rim highlights, and spatial media gallery."
    },
    {
      id: "swiss-minimal",
      name: "Swiss Minimalism",
      file: "styles/swiss-minimal.html",
      category: "Bold & Editorial",
      bestFor: "Architects, publishers, consulting firms, executive portfolios",
      description: "International Typographic Style with strict mathematical grids, giant display type, and high-contrast editorial photography."
    },
    {
      id: "aurora-liquid",
      name: "Aurora & Liquid Glass",
      file: "styles/aurora-liquid.html",
      category: "Modern & Depth",
      bestFor: "Flagship launches, AI/creative platforms, high-craft digital brands",
      description: "Fluid organic mesh gradients paired with refractive liquid-glass surfaces and iridescent specular edges."
    },
    {
      id: "retro-terminal",
      name: "Retro Terminal UI",
      file: "styles/retro-terminal.html",
      category: "Bold & Editorial",
      bestFor: "Security researchers, systems engineers, CLI/dev-first products",
      description: "Interactive CLI command prompt, phosphor monochrome CRT aesthetic, ASCII frames, and green-tinted visual previews."
    }
  ]
};
