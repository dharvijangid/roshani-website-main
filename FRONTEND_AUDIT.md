# Roshani Technologies Frontend Audit

**Audit date:** 15 December 2026  
**Scope:** Existing frontend source, dependency manifests, extracted website content/media inventories, and the Novatr public homepage as a visual reference.  
**Change boundary:** This phase adds this report only. No application code, styles, business information, backend, Supabase, or authentication was changed.

## Executive summary

The site is a small, client-rendered React application built with Vite and React Router. The current implementation has a coherent, warm editorial design and covers the main Roshani marketing, course, contact, registration, and journal journeys. It is not a blank slate: route behavior, course and company content, lead-generation actions, and a set of useful shared components are already present.

The largest redesign opportunity is visual rather than functional. Novatr’s current public homepage uses a higher-contrast, dark/navy presentation with a compact navigation, image-led hero, prominent course discovery action, impact figures, and more contemporary program cards. Those principles can inform a Roshani-specific redesign, without reusing Novatr’s logo, copy, imagery, metrics, or other brand assets.

The most important implementation constraint is that almost all displayed media currently comes from the live `roshani.net` WordPress media host. The app has no local public asset directory and no locally bundled fonts. The current registration/contact forms also use `mailto:` rather than submitting to an application service.

## 1. Existing project architecture

### Framework and dependencies

| Area | Current implementation |
|---|---|
| UI framework | React 19, JSX, JavaScript (no TypeScript configuration found) |
| Rendering | Client-side React root via `react-dom/client` |
| Routing | React Router DOM 7, using `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, and router hooks |
| Build/dev server | Vite 6 |
| Styling | One global CSS file; no CSS framework, CSS modules, or component styling library |
| Data | Static JSON for article content; other page content and presentation data are declared in `App.jsx` |
| Other dependencies | No UI, icon, form, animation, or backend client library declared |
| Scripts | `npm run dev`, `npm run build`, and `npm run preview`; no test or lint script declared |

Installed top-level package versions observed during the audit were React/React DOM 19.3.1, React Router DOM 7.18.7, and Vite 6.4.6. `package.json` declares version ranges.

### Source and project layout

| Path | Responsibility |
|---|---|
| `index.html` | Vite HTML entry, metadata, theme color, document title, and root mount element |
| `src/main.jsx` | Creates the React root, wraps the app in `BrowserRouter`, and imports the global stylesheet |
| `src/App.jsx` | Shared components, site data, page components, form logic, content helpers, and route dispatch; approximately 984 lines |
| `src/styles.css` | Global design tokens, layout and component styles, page styles, and responsive breakpoints; approximately 1,584 lines |
| `src/data/articles.json` | Five article records and one sample-page record |
| `extracted-content/` | WordPress page/content snapshots, crawl/extraction report, and image/video inventories |
| `dist/` | Existing generated Vite build output |
| `node_modules/` | Installed project dependencies |

No separate `public/`, component, page, or asset directories were found. No Vite configuration, test configuration, or lint configuration appeared in the inspected project tree.

## 2. Existing pages and routes

The app has a top-level React Router route for `/`, a one-segment slug, category archives, author archives, date archives, and a catch-all. A shared `RoutedPage` then selects the actual content page based on the normalized current path.

### Directly implemented content pages

| Route | Current page |
|---|---|
| `/` | Home |
| `/about/` | About and managing committee |
| `/services/` | Services overview and service detail sections |
| `/courses/` | Course catalog and learning outcomes |
| `/nav-nirman-professional-bim-course/` | Nav Nirman / Professional BIM course |
| `/lakshaya-nirman-nata-aspirants/` | Lakshaya Nirman / NATA course |
| `/franchise/` | Franchise information |
| `/student-registration-form/` | Student registration, program features, and enquiry form |
| `/contact/` | Contact details and enquiry form |
| `/blog/` | Journal listing |
| `/sample-page/` | Generic content page backed by a WordPress placeholder sample page |

### Article routes

The five routes below are rendered from `src/data/articles.json`:

- `/%f0%9f%8c%9fheritage-and-innovation-in-baroda%f0%9f%8c%9f/`
- `/https-www-roshani-net-master-bim-revit-training-india/`
- `/nata-training-institute-dream-big-excel-bigger-in-exams-with-indias-top-ranked-1/`
- `/opening-soon-new-institute-manjalpur-vadodara-rtpl/`
- `/welcome-to-roshani-technologies-pvt-ltd/`

### Archive and fallback patterns

- `/category/:slug/` — category archive
- `/author/:slug/` — author archive
- `/:year/:month/:day/` — date archive
- `/:slug/` — slug dispatch; known page/article paths render content and unknown paths reach the not-found page
- `*` — not-found page

Archive pages are derived from the same five local article records; they do not represent a live WordPress archive API.

The extraction snapshot reports 33 crawled source-site routes, nine WordPress page records, and five WordPress posts. That crawl includes WordPress templates and variants that are not standalone frontend routes in this React app. The extraction report records some source-side responses as HTTP 404 or 504; those are not React application routes.

## 3. Reusable components and current architecture

Shared presentation components defined in `App.jsx`:

- `Header` — top strip, brand link, desktop/mobile navigation, enquiry CTA, and mobile menu state.
- `Footer` — company summary, explore links, contact information, CTA, and social links.
- `SiteLayout` — shared header/main/footer wrapper.
- `Arrow`, `ButtonLink`, `Eyebrow`, and `SectionTitle` — small visual primitives.
- `PageHero` — reusable image-and-copy hero for inner pages.
- `ProgramCard`, `ArticleCard`, and `FeaturedArticleCard` — reusable course and journal cards.
- `EnquiryForm` — controlled form reused on both the registration and contact pages.

Page-level components include `HomePage`, `AboutPage`, `ServicesPage`, `CoursesPage`, `FranchisePage`, `CoursePage`, `RegistrationPage`, `ContactPage`, `BlogPage`, `ArticlePage`, `GenericPage`, `ArchivePage`, and `NotFoundPage`.

Content and navigation arrays (`media`, `navigation`, `services`, `committee`, and `testimonials`) are colocated near the top of `App.jsx`. This is manageable at the current size, but couples layout, content, form behavior, and routing in a single large file.

Repeated home/about markup renders the same committee and testimonials data with separate JSX. Those repeated patterns are candidates for shared grid components if implementation is approved.

## 4. Asset inventory

### App-used assets

`App.jsx` defines 15 image references and one YouTube embed URL. Most images are remote URLs hosted on `roshani.net`; Nachiket Shah's transparent portrait is stored locally at `public/images/nachiket-shah.png`.

| Use | Current media aliases |
|---|---|
| Brand and hero | `logo`, `hero` |
| Courses and services | `bim`, `nata`, `software`, `structure`, `product` |
| Franchise and team | `franchise`, `director`, `roshaniParikh`, `jagruti`, `ujala`, `nachiket` |
| Journal fallbacks | `bimStory`, `nataStory` |
| Video | `openingVideo` — YouTube embed used on the Manjalpur article |

The five article records also hold source-site image URLs. Article cards prefer the article’s own image, falling back to one of the shared media aliases.

### Extracted media inventory

The extraction files provide a larger source-site inventory than the React app currently uses:

- `extracted-content/images.json`: 273 inventoried image URL records.
- `extracted-content/videos.json`: three video-related records: two embeds/links and one YouTube channel link.
- `extracted-content/asset-inventory.csv`: 276 asset rows, including images and video-related records.
- Image formats recorded include PNG, JPG, SVG, WebP, and GIF.
- The extraction report says 259 image URLs were verified available, 13 variants were rate-limited (availability unknown), and one image URL was confirmed missing.
- The confirmed missing image is a WordPress/Pagelayer Owl video-play image, not one of the image aliases declared in the React app.

The extraction report also says the listed video records were verified available. These are crawl-time checks, not a guarantee of current availability.

### Fonts and icons

- No local font files or font-loading directives were found.
- CSS uses system font stacks: Aptos/Segoe UI for sans-serif text and Georgia/Times New Roman for serif text.
- No icon package or standalone icon assets are used by the React app. Arrows, plus marks, quote marks, and the mobile menu indicator are text characters/CSS.
- No favicon or application icon link was identified in `index.html`.

## 5. Navigation and frontend interactions

### Navigation

The header contains About, Services, Courses, Franchise, Stories, Contact, and an Enquire now action. The Courses dropdown links to the course catalog and both course detail pages. The header has a mobile menu toggle; selecting a link closes it.

The footer links to About, Services, the course catalog, BIM/Revit, NATA preparation, Stories, two telephone numbers, email, and Facebook/Instagram/YouTube. The contact page adds a Google Maps link, a support number, and social links. Article pages provide Facebook and X sharing links.

### Interactions and forms

- React Router handles internal navigation without full-page navigation.
- The enquiry form is controlled React state with required name, email, and course fields; the message field is optional.
- Submitting prevents the standard form post and redirects to a `mailto:roshani@roshani.net` URL, prefilled with the submitted details. No information is stored by this frontend.
- The same `EnquiryForm` component is reused on the registration and contact pages.
- The Manjalpur article conditionally renders a lazy-loaded YouTube iframe. Article body parsing also turns “Watch Now” URLs into external Instagram links.
- Images use lazy loading in card/team contexts; some page hero images use high fetch priority.
- CSS includes hover states and a reduced-motion media query.

No backend, authentication, or Supabase integration was found in the inspected frontend.

## 6. Link, content, duplication, and styling findings

### Links and route coverage

- The internal destinations used by the header, footer, course cards, CTAs, and journal cards correspond to implemented page or article paths.
- Article links are data-driven from the five records and are matched after path normalization (including percent-encoded paths).
- No obvious `href="#"`, `to="#"`, TODO, or FIXME placeholders were found in the inspected source.
- External destinations were inventoried in source but were not all independently opened and validated during this audit; only the extraction report’s crawl-time results are available.
- The source-site extraction report contains a broken Pagelayer image and inaccessible WordPress template URLs, but these are not links/assets currently wired into the React app.

### Issues to address or confirm before implementation

1. **Placeholder sample page:** `/sample-page/` displays generic WordPress starter copy from the extraction snapshot. It should be excluded or replaced only after the desired Roshani content is confirmed.
2. **Archive empty state:** `ArchivePage` falls back to rendering all posts when a filter has no matches. A user can request a category/date with no matching stories and see unrelated entries instead of an empty state.
3. **Content parsing:** `blocksFromText` infers headings and lists from plain-text patterns. It is simple but can misclassify content and loses richer source formatting.
4. **No article pagination/search:** The journal has five local posts and no search, category controls, or pagination.
5. **Mail client dependency:** Form submission relies on a configured default email app. There is no on-page submitted/error state, so visitors without a mail client may not complete the enquiry.
6. **Remote media dependency:** Key brand, team, course, and story images depend on the WordPress host. Availability, caching, responsive image variants, and fallback behavior are outside the app’s control.
7. **Image layout/optimization:** Most `<img>` usages do not specify intrinsic dimensions or responsive `srcset`/`sizes`; this may cause layout shift and unnecessary downloads on smaller screens.
8. **Single-file growth:** `App.jsx` currently combines route dispatch, content, components, and interaction code. Future visual updates will be safer if UI structure is separated without altering route slugs or behavior.
9. **Repeated JSX:** Committee and testimonial grids are represented more than once even though their data arrays are shared.
10. **Style consistency:** The existing palette and type are consistent at a broad level, but many component/page styles use literal colors in addition to root tokens. Responsive rules are centralized in one stylesheet at 1000px, 760px, and 480px breakpoints.
11. **Limited font consistency:** System font fallback can differ across devices; no webfont is bundled or declared.

## 7. Novatr-inspired redesign direction (Roshani-specific)

The reference was reviewed for broad composition and UI principles only. Recommended principles:

- High-contrast dark/navy foundation with one restrained, accessible accent gradient or color.
- Compact, clear sticky navigation and a clear enquiry action.
- Strong image-led hero using Roshani-owned assets, a readable overlay, concise Roshani copy, and a prominent course CTA.
- Follow the hero with verified Roshani impact/proof information, then clear course cards and services.
- Use a consistent card system, larger spacing rhythm, simple sans-serif hierarchy, and responsive image crops.
- Keep later sections editorial and trust-building: Roshani team, student testimonials, journal articles, contact CTA, and footer.
- Treat any metrics, partner claims, placement claims, durations, ratings, or enrolment counts as business facts requiring validation before publication. Do not copy Novatr’s figures or claims.

The current homepage already includes an intro, courses, services, committee, testimonials, stories, and contact CTA. These content sections can generally be retained and restyled/reordered rather than recreated.

## 8. Retain, improve, or replace

| Decision | Existing parts |
|---|---|
| **Retain** | React/Vite foundation; current business content and approved contact details; route slugs and path normalization; `BrowserRouter`; shared Header/Footer layout; course and article data; accessible form labels and native required-field checks; reduced-motion support; enquiry email destination |
| **Improve** | Split `App.jsx` by feature/page; extract reusable testimonial/team grids; centralize typography/color/spacing tokens; add explicit media dimensions, responsive variants, and meaningful fallbacks; make archive empty behavior truthful; provide visible form handoff guidance; review placeholder sample page and content formatting |
| **Replace visually** | Current warm forest/clay/sage visual treatment, page spacing/type scale, home hero composition, header treatment, course/service cards, and section transitions—using Roshani-specific assets and verified copy |

### Suggested implementation architecture after approval

```text
src/
  app/
    App.jsx
    routes.jsx
  components/
    layout/        Header, Footer, SiteLayout
    ui/            ButtonLink, Arrow, Eyebrow, SectionTitle
    cards/         ProgramCard, ArticleCard
    forms/         EnquiryForm
  pages/
    HomePage.jsx
    AboutPage.jsx
    CoursePage.jsx
    ContactPage.jsx
    RegistrationPage.jsx
    FranchisePage.jsx
    BlogPage.jsx
    ArticlePage.jsx
    ArchivePage.jsx
    NotFoundPage.jsx
  data/
    articles.json
    siteContent.js
  styles/
    tokens.css
    global.css
    components.css
    pages.css
```

This is a proposal, not an instruction to create those files now. The redesign should preserve existing routes, interactions, and business content unless separately approved.

## 9. Audit boundaries and source references

This report is based on static inspection of the current application source and the project’s extracted-content inventories. The media availability counts and source crawl statuses above are taken from `extracted-content/extraction-report.md`; they were not re-crawled for this report. A full live link/browser compatibility test is not claimed.

Key source references:

- `package.json`, `README.md`, `index.html`
- `src/main.jsx`, `src/App.jsx`, `src/styles.css`
- `src/data/articles.json`
- `extracted-content/asset-inventory.csv`
- `extracted-content/images.json`, `extracted-content/videos.json`
- `extracted-content/website-pages.json`, `extracted-content/website-content.md`
- `extracted-content/extraction-report.md`

**Next step:** Review this audit and approve the proposed direction or request changes. No redesign implementation has been started.
