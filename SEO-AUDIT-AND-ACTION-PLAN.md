# AIPrintStudio — SEO Audit & Action Plan (14 Dec 2026)

## 1. Why the site gets no results

| # | Finding | Severity | Status |
|---|---------|----------|--------|
| 1 | The site does not appear in search even for its own brand name ("aiprintstudio"), so Google has indexed little or none of it. | Critical | Needs Search Console (see Section 3). |
| 2 | **Canonical tags pointed to the wrong URLs on 23 of 32 pages.** Service, guide and blog pages declared `/services/x` (no slash) as canonical, while the real page and the sitemap use `/services/x/`. Google sees a canonical that redirects, which is a common cause of "Alternate page with proper canonical tag" or "Page with redirect" exclusions. | Critical | **Fixed.** All canonicals are now normalized to the trailing-slash URL in `Layout.astro`. |
| 3 | Internal links had no trailing slash (`/services/x`), so every click and crawl went through a redirect. | High | **Fixed** in 14 files. A crawl of the build finds 0 broken or redirecting internal links. |
| 4 | Positioning was limited to AI art to print. There were no pages for graphic design, social media, video, flyers, billboards, logos or menus, so the site couldn't rank for those services at all. | High | **Fixed.** 14 new service pages and 3 new blog posts. |
| 5 | Sitewide `Service` schema was repeated on every page, and the Organization had no `@id`. | Medium | **Fixed.** There is now one `ProfessionalService` entity with `@id`, `Service` and `BreadcrumbList` schema per service page, and a `WebSite` entity. |
| 6 | Hero images were preloaded on every page, which wastes bandwidth and slows LCP on subpages. | Medium | **Fixed.** Preload now runs on the homepage only. |
| 7 | Meta keywords tag (ignored by Google). | Low | Removed. |
| 8 | Unsourced claims: "95% of print shops reject", "internet's leading authority". | Medium (trust) | Removed or softened. **"Trusted by 500+ creators" is still on the page; keep it only if it's true.** |
| 9 | "Claude" was listed as an image generator. Claude doesn't generate images. | Low | Removed. |
| 10 | Titles over 60 characters were truncated in Google results. | Low | Shortened, and the brand suffix is now appended only when it fits. |
| 11 | Static `public/sitemap.xml` and `public/robots.txt` duplicated the generated routes and would go stale. | Medium | Removed. Both are now generated, and the sitemap has 49 URLs. |
| 12 | No `llms.txt` file. | Low | Added `public/llms.txt`, a short site summary for AI search tools. |
| 13 | No city, business address or real-name author/owner shown. The +92 number with no location context lowers trust for US/UK buyers. | High (E-E-A-T) | **You need to add this** (see Section 3). |
| 14 | Robots: Cloudflare's managed robots.txt blocks GPTBot, ClaudeBot, Google-Extended and similar bots. Googlebot and OAI-SearchBot are allowed. | Info | This is fine for Google ranking. If you want to be cited in ChatGPT/Perplexity answers, consider allowing `PerplexityBot` and `ChatGPT-User` in Cloudflare → AI Crawl Control. |

## 2. New pages and their target keywords

Each new page targets a specific buyer-intent phrase rather than broad terms like "graphic design", which a new domain can't win yet.

| Page | Primary keyword (long-tail) |
|------|-----------------------------|
| /services/graphic-design-services/ | affordable graphic design services for small business |
| /services/social-media-post-design/ | social media post design service |
| /services/social-media-management/ | affordable social media management for small business |
| /services/monthly-social-media-posts/ | monthly social media posts package |
| /services/short-form-video-editing/ | reels / TikTok video editing service |
| /services/ai-video-ads/ | AI video ads, AI UGC videos for social media |
| /services/flyer-design/ | custom flyer design service print-ready |
| /services/billboard-design/ | billboard design service |
| /services/logo-design/ | custom logo design with vector files |
| /services/brochure-design/ | tri-fold brochure design service |
| /services/menu-design/ | restaurant menu design service |
| /services/youtube-thumbnail-design/ | YouTube thumbnail design service |
| /services/recreate-design-in-illustrator/ | recreate design in Illustrator / convert image to editable vector |
| /services/print-on-demand-design-fix/ | fix design for Printify / DTF print-ready file |
| /blog/how-many-social-media-posts-per-month/ | how many social media posts per month |
| /blog/flyer-size-bleed-resolution-guide/ | flyer size bleed resolution |
| /blog/recreate-design-from-image-in-illustrator/ | recreate design from image in Illustrator |

**Lowest competition and best fit for you:** *recreate design in Illustrator*, *Printify / DTF design fix*, *AI image to vector*, *billboard design service*, *restaurant menu design*. These are specific problems with buyers ready to pay, and Fiverr shows strong demand from sellers offering exactly these.

Keyword volumes are not included because no Google Ads or Search Console account is connected. Connect Search Console to get real data (see Section 3).

## 3. What YOU need to do (in this order)

1. **Merge this update** so it goes live.
2. **Google Search Console** (search.google.com/search-console): add `aiprintstudio.com` as a Domain property and verify through Cloudflare DNS. Submit `https://aiprintstudio.com/sitemap.xml`. Then use **URL Inspection → Request indexing** for the homepage and the 5–10 most important service pages.
3. **Bing Webmaster Tools**: import from Search Console. Bing also feeds ChatGPT search.
4. **Google Business Profile**: create a service-area business profile ("Graphic designer") with your real city and the countries you serve. This is the strongest trust signal you can add for free.
5. **Add real trust details to /about/**: your name and photo, your city and country, years of experience, and links to your Behance, Dribbble, LinkedIn, Fiverr and Upwork profiles. Then add those links to the `sameAs` field in `Layout.astro`.
6. **Get your first 10–20 backlinks and citations:** Behance, Dribbble, LinkedIn company page, Facebook page, Clutch, DesignRush, GoodFirms, Sortlist, Crunchbase, Pinterest (post your work with links), and YouTube (before/after recreation videos). Use the same name, email and phone on every one.
7. **Reviews:** ask every client for a Google review. Show 3–5 real testimonials with names on the homepage.
8. **Portfolio:** add 2–3 real before/after examples to each new service page, especially social media, flyers and billboards. Use descriptive file names and alt text, e.g. `restaurant-menu-design-before-after.webp`.
9. **Content cadence:** publish 2 blog posts a month that answer buyer questions, such as "billboard design size and resolution", "how to fix Printify low resolution warning", "Canva to Illustrator" and "social media management cost". Link each post to its service page.
10. **Prices:** packages currently say "Get a quote". Showing "from $X" prices usually increases enquiries. Add your real prices when you're ready.

## 4. How to know it's working (check after 30 days)

- In Search Console → Pages, "Indexed" should rise toward 49 pages. If pages show "Crawled – currently not indexed", they need more unique content or backlinks.
- In Search Console → Performance, you should see impressions for brand and long-tail queries within 2–6 weeks.
- A search for "aiprintstudio" should show the homepage once it's indexed.
- Leading indicator: the number of WhatsApp chats that mention a specific service page.
