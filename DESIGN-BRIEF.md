
# SPICYVENUE — PREMIUM FOOD & CATERING WEBSITE

## 1. Role and expertise

Act as a senior frontend developer, UI/UX designer, creative web developer, Figma designer, motion graphics specialist, SEO specialist and software architect with more than 15 years of professional experience.

Design and develop a complete, production-quality website for **SpicyVenue**, a premium Indian food and catering brand serving corporate organisations, hostels, weddings, private functions, celebrations and special events.

Reference website: https://bisibisi.com/

Use the reference website to understand its business domain, food presentation, navigation and catering services. Do not copy its exact design, layouts, branding, images or written content.

Create an original, visually distinctive website with exceptional attention to typography, spacing, animations, responsiveness, micro-interactions and conversion-focused UI.

Do not create a basic restaurant template. Build a sophisticated digital experience that represents a premium food and hospitality brand.

---

## 2. Mandatory technology stack

Use the following technologies:

- React.js
- Next.js with App Router
- JavaScript and JSX only
- Tailwind CSS
- Motion / Framer Motion
- GSAP with ScrollTrigger for advanced scroll animations
- Lucide React icons
- Custom SVG elements and animated SVG paths
- Next.js Image component
- Next.js Link component
- Swiper where advanced carousels are necessary

### Strict development requirements

- Do not use TypeScript.
- Do not use Bootstrap.
- Do not use Material UI or prebuilt dashboard UI libraries.
- Do not use external CSS files.
- Do not use CSS modules.
- Do not write custom global CSS for UI styling.
- Use Tailwind CSS utility classes directly inside JSX components.
- Keep the framework-required Tailwind stylesheet limited to its necessary setup.
- Use component-level inline styles only when required for dynamic transforms, SVG properties or animation values.
- Use reusable, modular components.
- Create separate files for every major website section.
- Avoid unnecessary third-party dependencies.
- Maintain clean, readable and scalable code.
- Initially use organised static data.
- Structure the application for future backend API integration.

---

## 3. Brand identity and colour palette

Brand name: SpicyVenue

Suggested tagline: **Exceptional Food. Memorable Moments.**

Create a predominantly light-themed website using red, orange and green as its primary brand colours.

| Colour | Hex Code | Usage |
|---|---|---|
| Spice Red | #C92127 | Primary branding and CTA buttons |
| Deep Red | #A61920 | Hover states and emphasis |
| Flame Orange | #F47B20 | Highlights and gradients |
| Golden Orange | #FFB347 | Decorative accents |
| Fresh Green | #347A39 | Vegetarian categories and freshness |
| Deep Green | #225C2A | Green CTA buttons |
| Light Green | #EAF5E8 | Section and card backgrounds |
| Warm Cream | #FFF8EF | Alternate section backgrounds |
| Pure White | #FFFFFF | Main website background |
| Light Surface | #FAFAF7 | Premium surfaces |
| Light Red | #FDE8E5 | Decorative backgrounds |
| Light Orange | #FFF0DD | Highlights and icon backgrounds |
| Deep Charcoal | #211C17 | Primary text |
| Secondary Text | #786B60 | Descriptions |
| Border | #E9DED2 | Default borders |

### Gradient combinations

- Primary: #C92127 to #F47B20
- Secondary: #F47B20 to #FFB347
- Freshness: #347A39 to #8EBC54
- Light background: #FFF8EF to #FFFFFF
- Warm surface: #FDE8E5 to #FFF0DD

Maintain a sophisticated balance of approximately 75% light neutral colours, 15% red and orange, and 10% green accents.

Avoid excessive gradients and oversaturated sections. Use colours intentionally to maintain a premium appearance.

---

## 4. Creative design direction

Create a modern Indian food brand aesthetic combining:

- Luxury hospitality website design
- Modern editorial layouts
- Traditional Indian culinary influences
- Contemporary typography
- Cinematic food photography
- Organic shapes
- Minimalistic premium cards
- Creative SVG illustrations
- Fine decorative outlines
- Generous whitespace
- Asymmetrical layouts
- Bento grid layouts
- Layered images
- Magazine-inspired food presentations
- Premium scrolling experiences

Use large typography, strong visual hierarchy and beautiful compositions.

Avoid repeating the same card layout throughout the website. Every major section should have its own visual personality while maintaining brand consistency.

Use realistic, high-quality photography featuring Indian meals, traditional thalis, catering buffets, professional chefs, spices, vegetables and event dining arrangements.

---

## 5. Typography system

Use a premium font combination through Next.js font optimisation.

Suggested fonts:

- Playfair Display or Cormorant Garamond for selected editorial headings.
- Plus Jakarta Sans, Manrope or DM Sans for body text, navigation and controls.

Implement:

- Responsive large hero typography
- Elegant display headings
- Clear heading hierarchy
- Carefully controlled letter spacing
- Highlighted keywords
- Animated gradient text where suitable
- SVG hand-drawn underlines
- Animated heading reveals

Use responsive font sizing with Tailwind breakpoints and clamp values where required.

---

## 6. Complete website pages and routes

Develop all the following pages with individual designs:

- `/` — Home
- `/about` — About SpicyVenue
- `/menu` — Food menu
- `/menu/[category]` — Menu category details
- `/catering` — Catering overview
- `/catering/corporate` — Corporate catering
- `/catering/hostel` — Hostel and institutional catering
- `/catering/wedding` — Wedding catering
- `/catering/events` — Private event catering
- `/catering/festivals` — Festival and traditional catering
- `/gallery` — Food and event gallery
- `/faqs` — Frequently asked questions
- `/contact` — Contact information
- `/get-quote` — Catering quotation enquiry
- `/privacy-policy` — Privacy policy
- `/terms-and-conditions` — Terms and conditions

Create custom loading states, error states and a branded 404 page.

Do not leave incomplete pages, broken buttons or placeholder navigation links.

---

## 7. Premium header and navigation

Develop a sophisticated responsive header.

### Top contact bar

Include:

- Phone number
- Email address
- Social media icons
- Catering enquiry shortcut

### Main navigation

Include:

- SpicyVenue logo
- Home
- About Us
- Our Menu
- Catering Services
- Gallery
- Contact
- Get a Quote CTA

### Advanced header interactions

- Sticky navigation
- Transparent-to-solid transformation on scroll
- Frosted glass background where appropriate
- Animated active navigation indicator
- SVG underline drawing effect
- Animated mega menu
- Dropdown opening and closing transitions
- Animated dropdown chevrons
- Header shrink effect on scroll
- Smooth hamburger-to-close animation
- Mobile navigation drawer
- Mobile expandable menu categories
- Outside-click and Escape-key dismissal
- Keyboard-accessible navigation
- Scroll locking when mobile navigation is open

---

## 8. Homepage design and sections

Develop each homepage section as an independent component.

### Section 1: Cinematic hero

Create a high-impact hero section with:

- Large premium typography
- High-resolution food photography
- Split-screen or layered image composition
- Floating spice illustrations
- Organic image masks
- Animated SVG decorative paths
- Gradient CTA buttons
- Explore Menu button
- Get a Quote button
- Subtle background textures
- Animated scroll indicator
- Responsive desktop and mobile compositions

Suggested headline:

**Great Food. Extraordinary Experiences.**

Animations:

- Word-by-word heading reveal
- Staggered text transitions
- Image clip-path reveal
- Floating ingredient animation
- Slow image parallax
- Animated SVG food trails
- Button hover ripple
- Subtle rotating decorative circles

### Section 2: Food category exploration

Create a visually engaging food category section.

Categories may include:

- South Indian
- North Indian
- Traditional Andhra
- Telangana Cuisine
- Breakfast
- Vegetarian
- Non-Vegetarian
- Desserts
- Beverages
- Snacks and Starters

Use circular food images, premium category cards, animated outlines and interactive category navigation.

### Section 3: Our brand story

Create an editorial-style about section with:

- Layered food and kitchen images
- Brand introduction
- Culinary philosophy
- Quality and freshness information
- Animated SVG connecting lines
- Floating decorative elements
- Read More CTA

Use image parallax and staggered text reveals.

### Section 4: Catering services

Create individually designed premium cards for:

- Corporate catering
- Hostel catering
- Wedding catering
- Birthday catering
- Festival catering
- Family functions
- Private celebrations
- Institutional catering

Use gradient outlines, beautiful images, subtle 3D tilt, animated arrows and smooth hover effects.

### Section 5: Signature menu

Create an immersive menu showcase with:

- Featured food items
- Category tabs
- Vegetarian and non-vegetarian indicators
- Food descriptions
- Dietary information where verified
- Interactive food detail modals
- Animated transitions between categories

Use high-quality images, horizontal scrolling and animated menu filtering.

### Section 6: Why choose SpicyVenue?

Highlight proposed service strengths:

- Fresh ingredients
- Experienced culinary team
- Hygienic preparation
- Customisable menus
- Professional catering service
- Flexible food solutions
- Event planning support

Use custom animated SVG icons, minimal cards and animated connecting paths.

Do not publish unverified claims as established facts.

### Section 7: Corporate and hostel food solutions

Design a dedicated section showcasing recurring meal solutions.

Include:

- Employee lunch services
- Breakfast services
- Corporate event meals
- Weekly meal plans
- Hostel food services
- Institutional catering
- Bulk meal preparation
- Customisable menus

Use alternating layouts, animated meal cards and sticky-scroll storytelling.

### Section 8: Weddings and celebrations

Create a cinematic section featuring:

- Wedding buffet arrangements
- Engagements
- Receptions
- Traditional functions
- Birthday celebrations
- Housewarming ceremonies
- Festival gatherings

Use large photography, overlapping images, elegant typography and parallax effects.

### Section 9: How we work

Create an interactive catering process timeline:

1. Share your requirements.
2. Choose your menu.
3. Confirm your event details.
4. Receive your quotation.
5. Coordinate and enjoy your event.

Connect every step through animated SVG paths.

Animate the connecting line progressively as the user scrolls.

### Section 10: Kitchen and food preparation

Present the food preparation process using:

- Ingredients
- Professional preparation
- Cooking
- Quality checks
- Packaging
- Presentation and serving

Use visually rich image sequences and scroll-triggered reveals.

### Section 11: Catering enquiry experience

Create an interactive quotation form embedded into the homepage.

Include event type, guest count, food preferences, date and contact details.

Provide a clear path to the full quotation page.

### Section 12: Premium gallery

Create a responsive masonry or bento gallery.

Include:

- Food photography
- Catering arrangements
- Corporate meals
- Wedding buffets
- Kitchen photography
- Event dining experiences

Support category filtering, lightbox viewing, keyboard navigation and image animation effects.

### Section 13: Testimonials

Create a premium testimonial carousel with:

- Customer name
- Event category
- Review content
- Rating where available
- Customer image only when legitimately available

Include slider pagination, swipe support and animated transitions.

Initially use clearly identified demonstration content. Do not fabricate genuine customer reviews.

### Section 14: FAQs

Create an animated FAQ accordion.

Include questions about:

- Catering service categories
- Minimum order requirements
- Menu customisation
- Vegetarian options
- Corporate catering
- Hostel meal plans
- Event arrangements
- Booking and quotation process

Animate accordion expansion, chevron rotation and border colour transitions.

### Section 15: Final call-to-action

Create a visually impactful final CTA section using the brand gradient.

Include:

- Premium headline
- Short supporting text
- Request a Quote button
- WhatsApp button
- Animated SVG decorative paths
- Floating spice illustrations
- Subtle background movement

### Section 16: Footer

Develop a detailed premium footer containing:

- Brand logo
- Short brand description
- Quick navigation links
- Catering service links
- Contact information
- Social media links
- Operating hours when verified
- Location information when provided
- Privacy policy
- Terms and conditions
- Copyright

Include elegant SVG decorative separators above the footer.

---

## 9. Premium card design system

Create a reusable design system for multiple premium card variations.

### Card types

- Food menu cards
- Catering service cards
- Category cards
- Feature cards
- Gallery cards
- Process cards
- Testimonial cards
- Event cards
- Meal plan cards
- Interactive promotional cards

### Styling requirements

- Thin coloured outlines
- Double-layered borders
- Animated gradient borders
- Offset decorative outlines
- Rounded corners with consistent radii
- Soft shadows
- Accent-coloured icon backgrounds
- Gradient border overlays
- Elegant image containers
- Asymmetrical image shapes
- Layered card surfaces

### Card micro-interactions

- Smooth hover lift
- Subtle image zoom
- Slight 3D tilt
- Border highlight
- Animated corner accents
- Animated arrows
- Icon rotation
- Floating shadows
- Gradient movement
- Shine sweep effect on selected cards
- Press-down animation on click
- Smooth keyboard focus indicators

Ensure card animations do not create visual clutter or layout shifts.

---

## 10. Advanced SVG illustrations and path animations

SVG-based animations are a major requirement of this project.

Create original, reusable SVG illustrations that complement the food and catering theme.

### Custom SVG elements

Develop SVG illustrations for:

- Chilli peppers
- Curry leaves
- Coriander leaves
- Spices
- Steam rising from hot food
- Traditional food plates
- Chef hats
- Cooking utensils
- Bowls and spoons
- Wheat and grains
- Organic floral patterns
- Traditional rangoli-inspired patterns
- Hand-drawn circles
- Decorative arrows
- Curved connecting lines
- Organic section separators
- Abstract food silhouettes

### SVG animation techniques

Implement animations using:

- SVG pathLength animation
- strokeDasharray
- strokeDashoffset
- SVG path drawing
- Fill opacity transitions
- Stroke colour transitions
- Motion paths
- SVG masks
- SVG clip paths
- SVG gradients
- Animated SVG circles
- SVG transform animations
- SVG line tracing
- Compatible SVG path morphing
- Animated textPath where appropriate

### Micro SVG animations

Include small, carefully designed animations throughout the website:

1. Hand-drawn underline beneath highlighted headings.
2. Small animated chilli icon near important CTAs.
3. Curved SVG arrows pointing toward featured dishes.
4. Floating decorative curry leaves.
5. Steam lines moving above food illustrations.
6. Drawing animation for circular image outlines.
7. Animated checkmarks after successful form validation.
8. Plus-to-minus animation inside FAQ buttons.
9. Hamburger-to-cross menu transformation.
10. Animated navigation arrow paths.
11. Progress lines connecting catering process steps.
12. Decorative dotted paths connecting related content.
13. Organic wave animations between selected sections.
14. SVG orbiting elements around hero food images.
15. Rotating decorative circular text.
16. Button border tracing on hover.
17. Animated dotted circular outlines.
18. Subtle animated sparkles.
19. Animated food ingredient outlines.
20. Animated SVG decorative corner borders.
21. Animated location pin pulses.
22. Animated telephone icon movement.
23. Custom enquiry success illustration.
24. Animated scroll-down arrow.
25. SVG loading spinner.
26. Animated shopping or menu icons where appropriate.
27. Small animated leaf freshness indicators.
28. Custom page-scroll progress paths.

Use SVGs directly inside reusable React JSX components.

Animate SVG elements using Motion or GSAP.

Do not use heavy video or GIF files for simple decorative animations.

Avoid excessive continuous animations. Most decorative effects should activate on scroll, hover or interaction.

---

## 11. Complete animation and scrolling system

Develop a coordinated animation system rather than isolated random animations.

### Entrance animations

- Fade in
- Fade up
- Slide left
- Slide right
- Scale reveal
- Blur-to-clear
- Staggered children
- Sequential card reveal
- Text line reveal
- Word reveal
- Image mask reveal

### Scroll-driven animations

- Smooth scrolling
- Scroll reveal
- Image parallax
- Background parallax
- Scroll-linked transforms
- Sticky scrolling
- Pin and reveal
- Horizontal scrolling sections
- Scroll-based image scaling
- Scroll-based text transitions
- Scroll-based SVG drawing
- Progressive timeline animation
- Scroll progress indicator

### Advanced creative effects

- Magnetic CTA buttons
- Cursor-following accents on supported desktop devices
- 3D perspective cards
- Layered floating elements
- Image clipping transitions
- Masked text reveals
- Animated gradients
- Section-to-section transitions
- Cinematic image reveals
- Interactive bento grids
- Smooth image expansion
- Subtle mouse-position parallax

### Small UI micro-interactions

Implement polished animations for:

- Button hover
- Button press
- Icon hover
- Navigation hover
- Form focus
- Input label transition
- Dropdown transitions
- Checkbox selection
- Radio selection
- Range sliders
- Tab switching
- Accordion opening
- Carousel pagination
- Toast notifications
- Form validation
- Loading states
- Modal entrance and exit
- Mobile menu transitions
- WhatsApp floating button
- Back-to-top button

Use fast animations for controls, moderate animations for component transitions and longer animations only for cinematic storytelling sections.

Implement reduced-motion support.

Disable heavy parallax, pointer-based effects and unnecessary animation on low-performance or touch devices.

---

## 12. Interactive menu functionality

Develop a complete food menu browsing experience.

Include:

- Dynamic category tabs
- Search by food name
- Vegetarian and non-vegetarian filters
- Featured items
- Seasonal items when available
- Menu category pages
- Food item descriptions
- Food detail modal
- Dietary indicators
- Responsive grid layout
- Clear filter option
- Empty search results UI
- Animated filtering using layout transitions

Use static menu data with consistent IDs and slugs.

Ensure the menu is ready for future API integration.

---

## 13. Advanced catering quotation form

Develop a fully functional multi-step quotation form.

### Step 1: Event type

- Corporate
- Hostel
- Wedding
- Birthday
- Family function
- Festival
- Other

### Step 2: Event information

- Event date
- Event location
- Number of guests
- Service duration
- Breakfast, lunch, dinner or multiple meals

### Step 3: Food preferences

- Vegetarian
- Non-vegetarian
- Mixed
- Cuisine preference
- Menu requirements
- Dietary requirements

### Step 4: Service requirements

- Buffet
- Packed meals
- Traditional serving
- Live food counters
- Regular meal service
- Custom requirements

### Step 5: Contact information

- Full name
- Phone number
- Email address
- Organisation name when applicable
- Additional requirements

### Step 6: Review enquiry

- Display the entered details.
- Allow editing before submission.
- Validate required fields.
- Provide an option to send the enquiry through WhatsApp.
- Prepare a separate submission handler for future API integration.

### Form design requirements

- Animated step indicators
- SVG progress line
- Animated selection cards
- Smooth step transitions
- Input validation states
- Loading animations
- Error notifications
- Review summary
- Animated success illustration

Do not display a successful server submission when no backend is connected.

---

## 14. Gallery and media features

Implement:

- Responsive masonry gallery
- Category filters
- Fullscreen image lightbox
- Previous and next controls
- Keyboard navigation
- Touch swipe support
- Image captions
- Optimised image loading
- Custom loading placeholders
- Smooth image transitions
- Animated category switching

Use local images stored in organised public asset folders.

Do not depend on unreliable random external image URLs.

---

## 15. Floating utility components

Create reusable floating elements:

- WhatsApp contact button
- Phone call button
- Back-to-top button
- Animated scroll-progress indicator
- Mobile bottom enquiry bar

Use subtle entrance animations, pulse effects and hover tooltips.

Ensure floating elements do not overlap website content, form controls or mobile navigation.

Use proper safe-area spacing on mobile devices.

---

## 16. Responsive design

The complete website must be responsive across:

- Small mobile devices
- Large mobile devices
- Tablets
- Laptops
- Desktop monitors
- Ultra-wide displays

Implement mobile-first layouts.

Requirements:

- No horizontal overflow
- Responsive typography
- Responsive image sizes
- Mobile-friendly navigation
- Touch-friendly controls
- Responsive cards
- Proper content spacing
- Responsive galleries
- Mobile-friendly forms
- Adaptive animations
- Appropriate image aspect ratios
- Correct stacking order
- Consistent alignment
- No clipped headings or overlapping content

Test the website at widths of 320px, 375px, 425px, 768px, 1024px, 1440px and 1920px.

---

## 17. SEO requirements

Make every public page SEO-ready.

Implement:

- Page-specific metadata
- Unique titles and descriptions
- Canonical URLs
- Open Graph metadata
- Social sharing images
- Sitemap
- Robots.txt
- Semantic HTML
- Descriptive image alt attributes
- SEO-friendly URLs
- Breadcrumb navigation
- Proper heading hierarchy
- Internal linking
- Server-rendered content where appropriate
- Structured data using JSON-LD

Use suitable structured data types such as:

- Organization
- LocalBusiness or an appropriate business subtype
- Service
- BreadcrumbList
- WebSite

Prepare location-specific SEO content only for service locations confirmed by the business.

Do not insert fake ratings, unverified addresses, invented business statistics or misleading structured data.

---

## 18. Accessibility requirements

Follow WCAG 2.2 AA accessibility principles.

Include:

- Keyboard-accessible navigation
- Proper semantic HTML
- Visible focus indicators
- Accessible form labels
- Appropriate ARIA attributes
- Accessible dropdowns
- Accessible modals
- Modal focus trapping
- Escape-key dismissal
- Meaningful alternative text
- Sufficient colour contrast
- Reduced-motion support
- Screen-reader-friendly status notifications
- Accessible accordion controls
- Decorative SVGs hidden from assistive technology

Do not rely on colour alone to communicate important information.

---

## 19. Performance optimisation

Optimise the website for production.

Implement:

- Next.js image optimisation
- Responsive image sizes
- WebP and AVIF assets where suitable
- Lazy loading
- Priority loading for important hero images
- Font optimisation
- Server Components by default
- Client Components only when interactivity is required
- Dynamic imports for heavy interactive components
- Animation cleanup
- Proper GSAP context cleanup
- Efficient SVG animations
- Minimal re-renders
- Optimised bundle size
- Efficient event listeners
- Passive scroll listeners where appropriate

Prefer transform and opacity animations whenever possible.

Avoid animation-induced layout shifts.

Target Lighthouse scores of 90 or above where feasible, without sacrificing accessibility or core functionality.

---

## 20. Required project architecture

Follow a clean, feature-based modular folder structure.

```text
spicyvenue/
├── app/
│   ├── layout.jsx
│   ├── page.jsx
│   ├── loading.jsx
│   ├── error.jsx
│   ├── not-found.jsx
│   ├── globals.css
│   ├── about/
│   │   └── page.jsx
│   ├── menu/
│   │   ├── page.jsx
│   │   └── [category]/
│   │       └── page.jsx
│   ├── catering/
│   │   ├── page.jsx
│   │   ├── corporate/
│   │   ├── hostel/
│   │   ├── wedding/
│   │   ├── events/
│   │   └── festivals/
│   ├── gallery/
│   ├── contact/
│   ├── faqs/
│   ├── get-quote/
│   ├── privacy-policy/
│   ├── terms-and-conditions/
│   ├── sitemap.js
│   └── robots.js
├── components/
│   ├── layout/
│   │   ├── TopBar.jsx
│   │   ├── Header.jsx
│   │   ├── MegaMenu.jsx
│   │   ├── MobileMenu.jsx
│   │   └── Footer.jsx
│   ├── home/
│   │   ├── Hero.jsx
│   │   ├── FoodCategories.jsx
│   │   ├── AboutSection.jsx
│   │   ├── CateringServices.jsx
│   │   ├── SignatureMenu.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── CorporateSolutions.jsx
│   │   ├── HostelSolutions.jsx
│   │   ├── WeddingSection.jsx
│   │   ├── CateringProcess.jsx
│   │   ├── KitchenSection.jsx
│   │   ├── QuoteSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FAQSection.jsx
│   │   └── FinalCTA.jsx
│   ├── catering/
│   ├── menu/
│   ├── gallery/
│   ├── forms/
│   ├── cards/
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── GradientButton.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Container.jsx
│   │   ├── Modal.jsx
│   │   ├── Accordion.jsx
│   │   ├── Input.jsx
│   │   ├── Skeleton.jsx
│   │   └── Toast.jsx
│   ├── animations/
│   │   ├── ScrollReveal.jsx
│   │   ├── StaggerReveal.jsx
│   │   ├── TextReveal.jsx
│   │   ├── ImageReveal.jsx
│   │   ├── ParallaxImage.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── TiltCard.jsx
│   │   ├── FloatingElement.jsx
│   │   └── ScrollProgress.jsx
│   ├── svg/
│   │   ├── AnimatedPath.jsx
│   │   ├── ChilliIllustration.jsx
│   │   ├── LeafIllustration.jsx
│   │   ├── SteamAnimation.jsx
│   │   ├── DecorativeUnderline.jsx
│   │   ├── CurvedArrow.jsx
│   │   ├── OrganicDivider.jsx
│   │   ├── CircularText.jsx
│   │   ├── ProcessConnector.jsx
│   │   └── SuccessIllustration.jsx
│   └── floating/
│       ├── WhatsAppButton.jsx
│       ├── CallButton.jsx
│       ├── BackToTop.jsx
│       └── MobileActionBar.jsx
├── data/
│   ├── navigation.js
│   ├── menu.js
│   ├── categories.js
│   ├── services.js
│   ├── gallery.js
│   ├── testimonials.js
│   ├── faqs.js
│   └── site.js
├── hooks/
├── lib/
│   ├── seo.js
│   ├── animations.js
│   ├── validation.js
│   └── utils.js
├── public/
│   ├── logo/
│   ├── images/
│   │   ├── hero/
│   │   ├── food/
│   │   ├── catering/
│   │   ├── corporate/
│   │   ├── hostel/
│   │   ├── wedding/
│   │   └── gallery/
│   └── icons/
├── next.config.mjs
├── postcss.config.mjs
├── jsconfig.json
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

The global stylesheet must contain only the Tailwind framework setup. All UI styling must remain within JSX components.

---

## 21. Code quality requirements

- Use meaningful component and variable names.
- Avoid duplicate code.
- Avoid oversized monolithic components.
- Maintain reusable animation variants.
- Use centralised site configuration.
- Use consistent design tokens.
- Use correct React keys.
- Handle loading, empty and error states.
- Clean up event listeners and animations.
- Prevent hydration errors.
- Avoid unnecessary useEffect calls.
- Use the client directive only where necessary.
- Maintain consistent import aliases.
- Do not expose secrets or credentials.
- Make static data easy to replace with API data.

---

## 22. Testing and final validation

Before delivering the website:

- Install all required dependencies.
- Run the development server.
- Run lint checks.
- Run the production build.
- Resolve compilation errors.
- Resolve hydration warnings.
- Check all navigation links.
- Test menu category filtering.
- Test gallery interactions.
- Test all form steps.
- Test form validation.
- Check responsive behaviour.
- Test keyboard interactions.
- Verify animations and reduced-motion behaviour.
- Verify image loading.
- Check SEO metadata.
- Verify the 404 page.
- Ensure there are no unintended horizontal scrollbars.
- Ensure there are no overlapping elements.
- Ensure the browser console contains no unresolved application errors.

Include a README with installation, development, production build and deployment instructions.

Document any features that require real business information or backend integration before launch.

---

## 23. Expected final deliverables

Deliver the complete SpicyVenue website with:

- Full Next.js source code
- All website pages
- All reusable React components
- Advanced animation components
- Animated SVG illustrations and paths
- Premium light-themed UI
- Red, orange and green brand identity
- Optimised food imagery
- Responsive layouts
- Interactive menu
- Catering quotation experience
- Functional navigation
- SEO configuration
- Accessibility features
- Static data configuration
- API-ready architecture
- Production build configuration
- Documentation

Do not return only a design explanation, sample homepage, incomplete mockup or project skeleton.

Implement the actual complete website.

The finished result must feel like a professionally designed, high-end food and hospitality brand website with modern creative interactions, refined animated details, sophisticated outlines, exceptional photography and a smooth user experience.

Start by establishing the design system, project architecture and reusable animation components. Then implement the homepage, all internal pages, interactive features and final production validation.
