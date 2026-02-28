Here's a comprehensive summary you can paste directly into Claude Code:

---

**Project: Astro Blog — "That friend on Tuesday afternoon"**

**Stack**
- Astro (static site generator) with MDX integration
- Tailwind CSS for styling
- JetBrains Mono as the sole font (via Google Fonts)
- Kotlin Playground embedded widget for interactive code snippets
- Deployment target: Vercel or Netlify (auto-deploy on git push)

**Design**
- Terminal / monospace hacker aesthetic
- Dark mode only (`#0d0d0d` background)
- Single accent color `#a8ff78` (soft green), used sparingly
- Subtle scanline overlay via CSS pseudo-element for CRT feel
- Custom Tailwind color palette named `terminal` with keys: `bg`, `surface`, `border`, `muted`, `dim`, `text`, `bright`, `accent`
- Zero JS by default (Astro's default behavior)

**Folder structure**
```
your-astro-project/
├── tailwind.config.mjs
└── src/
    ├── content/
    │   ├── config.ts
    │   └── blog/
    │       └── hello.mdx
    ├── snippets/
    │   └── hello.kt
    ├── layouts/
    │   └── BaseLayout.astro
    ├── components/
    │   └── KotlinPlayground.astro
    └── pages/
        ├── index.astro
        ├── about.astro
        ├── projects.astro
        ├── contact.astro
        └── blog/
            ├── index.astro
            └── [slug].astro
```

**Key files and their roles**

`BaseLayout.astro` — wraps every page. Contains the `<head>`, sticky nav, main slot, and footer. Nav links: Home, Blog, About, Projects, Contact. Active link renders as `[label]` with accent color. Scanline overlay and custom scrollbar are defined here as global `<style>` tags.

`tailwind.config.mjs` — extends Tailwind with `fontFamily.mono` set to JetBrains Mono and the full `terminal` color palette.

`src/content/config.ts` — defines the `blog` content collection with Zod schema: `title` (string), `date` (date), `description` (string, optional).

`src/pages/index.astro` — hero section with intro text + placeholder avatar box (bordered square, swap with `<img>` later), plus a list of recent posts sorted by date descending.

`src/pages/blog/index.astro` — full post list with title, description, and date.

`src/pages/blog/[slug].astro` — dynamic post page. Renders MDX `<Content />` inside an `<article class="prose">`. Prose styles are global CSS defined in `BaseLayout.astro`.

`src/components/KotlinPlayground.astro` — reads a `.kt` file from `src/snippets/` using Node `fs.readFileSync` at build time, injects the content into a `<pre class="kotlin-code">` tag, loads the Kotlin Playground script, and applies `is:global` styles for darcula theme + JetBrains Mono font at 14px.

`src/pages/about.astro`, `projects.astro`, `contact.astro` — stub pages, minimal content, same `BaseLayout`.

**Kotlin Playground integration details**
- Script loaded via CDN: `https://unpkg.com/kotlin-playground@1`
- Selector: `.kotlin-code`
- Default platform: `data-target-platform="java"` (JVM, required for `println` to work)
- Theme: `darcula`
- Font override uses `!important` to beat the widget's own injected styles — this is intentional

**Post authoring workflow**
1. Create a `.kt` file in `src/snippets/` for any code snippet
2. Create a `.mdx` file in `src/content/blog/` with frontmatter: `title`, `date`, `description`
3. Import `KotlinPlayground` at the top of the MDX file (outside frontmatter)
4. Use `<KotlinPlayground src="filename.kt" />` anywhere in the post
5. `git push` → auto-deploys

**What's not done yet (future work)**
- Real photo on the index page (replace the placeholder box)
- Color theming pass (deliberately deferred)
- Syntax highlighting for non-Kotlin code blocks (currently unstyled or disabled)
- Contact form (currently just links)
- Projects page content (Shopree is stubbed in)
- SEO / og:image meta tags