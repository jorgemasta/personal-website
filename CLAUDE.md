# CLAUDE.md

## Project Overview

This is a **personal developer portfolio website** for Jorge Marrero, built with Gatsby v1 and Netlify CMS. It follows the JAMstack architecture: content lives in markdown files with YAML frontmatter, Gatsby generates static pages at build time, and Netlify handles deployment and CDN.

The site includes a developer profile home page, an about page, a products showcase (demo/template content from the Kaldi coffee starter), a blog with posts, and a CMS admin interface.

## Tech Stack

- **Static site generator:** Gatsby v1.9.63
- **UI library:** React v16.2.0
- **CMS:** Netlify CMS (git-gateway backend)
- **CSS framework:** Bulma + custom SCSS
- **Additional UI:** Semantic UI React (icons, progress bars on home page)
- **Fonts:** Montserrat (Google Fonts)
- **Hosting:** Netlify (configured via `netlify.toml`)
- **Formatter:** Prettier (trailing comma es5, no semi, single quotes)

## Commands

| Command | Description |
|---------|-------------|
| `npm run develop` | Start Gatsby dev server (alias: `npm start`) |
| `npm run build` | Production build (outputs to `public/`) |
| `npm run serve` | Serve the production build locally |
| `npm run format` | Run Prettier on `src/**/*.js` |
| `npm test` | No tests configured (exits with error) |

There is no linter configured. There is no test suite.

## Project Structure

```
├── gatsby-config.js          # Gatsby plugins and site metadata
├── gatsby-node.js            # Dynamic page generation from markdown
├── netlify.toml              # Netlify build config (publish: public/)
├── package.json              # Dependencies and scripts
├── static/
│   ├── admin/config.yml      # Netlify CMS collection/field definitions
│   └── img/                  # Static images (uploaded via CMS)
└── src/
    ├── assets/scss/          # SCSS stylesheets
    │   ├── all.scss          # Main entry: Bulma imports, global styles, animated gradient
    │   ├── _fonts.scss       # Montserrat font import
    │   └── _home.scss        # Home page profile card styles
    ├── cms/
    │   ├── cms.js            # Netlify CMS init and preview template registration
    │   └── preview-templates/ # CMS live preview components
    ├── components/           # Reusable React components
    │   ├── Content.js        # Content + HTMLContent (dangerouslySetInnerHTML)
    │   ├── Features.js       # Grid of image+text blurbs
    │   ├── Navbar.js         # Navigation bar (currently not rendered)
    │   ├── Pricing.js        # Pricing plan cards
    │   └── Testimonials.js   # Quote/author testimonial cards
    ├── img/                  # Source SVG assets (logo, GitHub icon)
    ├── layouts/
    │   └── index.js          # TemplateWrapper: Helmet, Netlify Identity, global imports
    ├── pages/                # Markdown content files + 404.js
    │   ├── home/home.md      # Home page data (profile, social links, skills)
    │   ├── about/about.md    # About page content
    │   ├── product/product.md # Products page (complex structured data)
    │   ├── blog/blog.md      # Blog index page
    │   └── blog/*.md         # Individual blog posts
    └── templates/            # Page template components
        ├── home-page.js      # Developer profile with skills and social links
        ├── about-page.js     # Simple title + markdown body
        ├── product-page.js   # Multi-section product showcase
        ├── blog-page.js      # Blog listing (filters for blog-post templateKey)
        └── blog-post.js      # Individual blog post display
```

## Architecture and Key Patterns

### Page Generation

All pages are generated dynamically in `gatsby-node.js`:

1. GraphQL queries all `MarkdownRemark` nodes
2. Each markdown file's `frontmatter.templateKey` determines which template renders it (e.g., `home-page` resolves to `src/templates/home-page.js`)
3. Each markdown file's `frontmatter.path` determines the URL route
4. The `path` value is passed as page context so templates can query their specific data

### Content Model (Markdown Frontmatter)

Content is stored as YAML frontmatter in markdown files under `src/pages/`. Each file must have:

- **`templateKey`** - maps to a file in `src/templates/` (e.g., `home-page`, `blog-post`)
- **`path`** - the URL route for the page (e.g., `/`, `/about`, `/blog`)

Additional frontmatter fields vary by template. Complex nested data (arrays of blurbs, pricing plans, social links, skills) is stored as YAML objects/arrays.

### Routes

| Route | Template | Content File |
|-------|----------|-------------|
| `/` | `home-page.js` | `src/pages/home/home.md` |
| `/about` | `about-page.js` | `src/pages/about/about.md` |
| `/products` | `product-page.js` | `src/pages/product/product.md` |
| `/blog` | `blog-page.js` | `src/pages/blog/blog.md` |
| `/<slug>` | `blog-post.js` | `src/pages/blog/<date>-<slug>.md` |

### CMS Integration

- CMS admin UI available at `/admin/` (configured in `static/admin/config.yml`)
- Uses git-gateway backend (requires Netlify Identity)
- Preview templates in `src/cms/preview-templates/` mirror actual templates for WYSIWYG editing
- Media uploads go to `static/img/`
- Blog posts use the slug pattern `{{year}}-{{month}}-{{day}}-{{slug}}`

### Layout

`src/layouts/index.js` wraps all pages with:
- React Helmet for SEO meta tags (title: "Developer | Jorge Marrero")
- Netlify Identity widget script (loaded from CDN)
- Semantic UI CSS import
- Global SCSS import (`assets/scss/all.scss`)
- The Navbar component exists but is currently **commented out** (not rendered)

### Styling

- **Bulma** provides the grid system, typography, and utility classes
- **Custom SCSS** in `src/assets/scss/`:
  - Animated gradient background on the body (cycles through 4 colors over 10 seconds)
  - Profile card with white background, shadow, and rounded corners
  - Responsive breakpoints at 768px (tablet) and 1024px (desktop)
  - Font: Montserrat
  - Accent color: `$kaldi-red: #FD461E`
- **Semantic UI React** used for `Icon` and `Progress` components on the home page

## Conventions

### Code Style

- **Prettier** config (from `package.json` format script): trailing commas (es5), no semicolons, single quotes
- React components use functional components with `prop-types` validation
- Templates export both the component (named export) and a default export
- Templates include a GraphQL page query at the bottom of the file

### File Naming

- Templates: `kebab-case.js` matching the `templateKey` value (e.g., `home-page.js`)
- Components: `PascalCase.js` (e.g., `Features.js`, `Navbar.js`)
- Markdown content: organized in subdirectories by type (`home/`, `about/`, `blog/`, `product/`)
- Blog posts: `YYYY-MM-DD-slug-title.md`
- SCSS partials: `_name.scss`

### Adding a New Page

1. Create a markdown file in `src/pages/<section>/<name>.md` with `templateKey` and `path` frontmatter
2. Create or reuse a template in `src/templates/<templateKey>.js` with a GraphQL query
3. (Optional) Add a CMS collection/file entry in `static/admin/config.yml`
4. (Optional) Create a preview template in `src/cms/preview-templates/`

### Adding a New Blog Post

1. Create `src/pages/blog/YYYY-MM-DD-<slug>.md`
2. Set frontmatter: `templateKey: blog-post`, `path: /<slug>`, `title`, `date`, `description`
3. Write markdown body content

## Important Notes

- This uses **Gatsby v1** (not v2+). The API differs from modern Gatsby (e.g., `boundActionCreators` instead of `actions` in `gatsby-node.js`, layouts work differently).
- There is **no test suite** — `npm test` just prints an error message.
- There is **no linter** (ESLint) configured.
- The Navbar component exists but is **not rendered** (commented out in the layout).
- Some content is leftover from the Kaldi coffee shop starter template (about page, products page, some blog posts). The home page has been customized for Jorge Marrero's developer portfolio.
- Node v8.2.0+ is the recommended runtime (per README).
