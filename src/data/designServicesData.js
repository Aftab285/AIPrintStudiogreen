// Graphic design, social media and video services.
// Each entry is rendered by src/pages/services/[slug].astro (kind: "design").
// Keyword targets were chosen for buyer intent + lower competition (long-tail).
// Turnaround and package scopes are defaults — adjust them to match how you actually work.

export const designServicesData = {
  "graphic-design-services": {
    slug: "graphic-design-services",
    kind: "design",
    category: "Graphic Design",
    title: "Affordable Graphic Design Services for Small Businesses",
    shortTitle: "Graphic Design Services",
    metaTitle: "Affordable Graphic Design Services for Small Business",
    metaDescription:
      "Graphic design for small businesses: social media posts, flyers, logos, menus, brochures and billboards. Made in Adobe Illustrator, with editable files.",
    badge: "All Design Services",
    heroHeading: "Affordable Graphic Design Services for Small Businesses",
    heroSubheading:
      "One designer for everything your brand needs — social media posts, flyers, logos, menus, brochures, billboards and print files — built by hand in Adobe Illustrator and Photoshop, with editable source files included.",
    turnaround: "24–72 Hours",
    summary:
      "Most small businesses don't need an expensive agency — they need a reliable designer who understands both screens and print. We design marketing graphics that look sharp on Instagram and print cleanly at the shop, because every file is set up with the right size, resolution, colour mode and bleed from the start.",
    keyTakeaways: [
      "Every design is made by a human designer in Adobe Illustrator / Photoshop — not a template swap.",
      "You receive editable source files (.AI / .PSD) plus ready-to-use PNG, JPG and print PDF.",
      "Print jobs are set up in CMYK with bleed and safe margins, so the print shop accepts them first time.",
      "One point of contact on WhatsApp for every design request — no account managers in between.",
    ],
    included: [
      { title: "Social media design", desc: "Post, carousel, story and cover designs sized for Instagram, Facebook, LinkedIn and TikTok." },
      { title: "Print marketing", desc: "Flyers, brochures, posters, menus, business cards, banners and billboards — print-ready." },
      { title: "Brand assets", desc: "Logo design, logo redraws, colour palettes and simple brand guides so everything matches." },
      { title: "Recreation & vectorization", desc: "Recreate any image, AI design or old file in Illustrator as clean, editable vector artwork." },
      { title: "Video & motion", desc: "Short-form reels, AI video ads and animated posts for social media." },
      { title: "Print file preparation", desc: "CMYK conversion, bleed, die-lines and preflight checks before you send files to the printer." },
    ],
    idealFor: ["Restaurants & cafés", "Real estate agents", "Clinics & salons", "E-commerce & Etsy sellers", "Event organisers", "Startups & local service businesses"],
    processSteps: [
      { step: "01", title: "Send your brief", desc: "Tell us what you need, where it will be used (online or print) and share any logo, photos or examples you like." },
      { step: "02", title: "First design draft", desc: "We design the first concept and send a preview on WhatsApp or email, usually within 24–48 hours." },
      { step: "03", title: "Revisions", desc: "You request changes and we refine the design until it's right." },
      { step: "04", title: "Final files", desc: "You receive ready-to-post and print-ready files, plus the editable source file." },
    ],
    packages: [
      { name: "Single Design", scope: ["One design (post, flyer, menu page, etc.)", "2 revision rounds", "PNG/JPG + print PDF", "Editable source file"] },
      { name: "Design Bundle", scope: ["5–10 designs in one matching style", "Brand colours & fonts kept consistent", "All sizes for social + print", "Priority turnaround"] },
      { name: "Monthly Designer", scope: ["Ongoing design requests each month", "Social posts, print and ads", "Dedicated WhatsApp line", "Monthly content calendar"] },
    ],
    deliverables: ["Adobe Illustrator (.AI)", "Photoshop (.PSD)", "Print PDF (CMYK + bleed)", "PNG / JPG for web", "SVG / EPS vectors"],
    faqs: [
      { q: "Do I get the editable source file?", a: "Yes. Every project includes the editable Adobe Illustrator or Photoshop file, so you or any other designer can update it later." },
      { q: "Can you design for both social media and print?", a: "Yes. We set up each file for its destination — RGB and correct pixel sizes for social media, and CMYK, 300 DPI and bleed for printed items." },
      { q: "How do I send my project?", a: "Message us on WhatsApp or use the quote form. Share what you need, the size, and any logo or reference images. You'll get a reply with a quote and timeline." },
      { q: "Do you work with clients outside Pakistan?", a: "Yes. We work remotely with clients in the US, UK, Canada, Australia, Europe and the Middle East, and deliver all files online." },
    ],
    related: ["social-media-post-design", "flyer-design", "logo-design", "recreate-design-in-illustrator"],
  },

  "social-media-post-design": {
    slug: "social-media-post-design",
    kind: "design",
    category: "Social Media",
    title: "Social Media Post Design Service",
    shortTitle: "Social Media Post Design",
    metaTitle: "Social Media Post Design Service — Instagram & Facebook",
    metaDescription:
      "Custom social media post design for Instagram, Facebook, LinkedIn and TikTok. On-brand posts, carousels and stories, delivered fast with editable files.",
    badge: "Social Media",
    heroHeading: "Custom Social Media Post Design for Instagram, Facebook & LinkedIn",
    heroSubheading:
      "Scroll-stopping posts, carousels, stories and promo graphics designed around your brand — in the exact sizes each platform needs.",
    turnaround: "24–48 Hours",
    summary:
      "Generic templates make a brand look like everyone else. We design custom social media posts using your logo, colours and offers, so your feed looks consistent and professional. Each design is exported in the right size for each platform: 1080×1350 feed posts, 1080×1920 stories and reels covers, LinkedIn and Facebook formats.",
    keyTakeaways: [
      "Designed for each platform's current recommended sizes (e.g. 1080×1350 for Instagram feed).",
      "Carousel posts designed as one continuous story to increase swipes and saves.",
      "Clear, readable text hierarchy so posts work on small phone screens.",
      "Editable Canva or Photoshop templates available so you can reuse the style.",
    ],
    included: [
      { title: "Feed posts", desc: "Promotional, informational, quote and product posts for Instagram, Facebook and LinkedIn." },
      { title: "Carousels", desc: "Multi-slide educational or sales carousels designed to be swiped." },
      { title: "Stories & reel covers", desc: "Vertical 9:16 story graphics, highlight covers and reel cover images." },
      { title: "Ad creatives", desc: "Static ad designs for Meta Ads in feed, story and square formats." },
      { title: "Festive & event posts", desc: "Eid, Ramadan, Christmas, Black Friday and sale campaign graphics." },
      { title: "Profile branding", desc: "Profile picture, cover photos and highlight icons that match your brand." },
    ],
    idealFor: ["Restaurants & food brands", "Real estate", "Fashion & beauty", "Clinics & gyms", "Coaches & consultants", "Online stores"],
    processSteps: [
      { step: "01", title: "Share your brand", desc: "Send your logo, colours, offers and any accounts whose style you like." },
      { step: "02", title: "Style direction", desc: "We design the first posts to set a consistent look for your feed." },
      { step: "03", title: "Revise & approve", desc: "You review on WhatsApp and request changes." },
      { step: "04", title: "Ready to post", desc: "Receive final files in every size, named and ready to upload or schedule." },
    ],
    packages: [
      { name: "Starter", scope: ["5 custom post designs", "Feed + story sizes", "2 revision rounds"] },
      { name: "Growth", scope: ["15 post designs incl. carousels", "Captions on request", "Consistent feed style"] },
      { name: "Brand Kit", scope: ["30 posts + story templates", "Highlight covers & profile kit", "Editable templates"] },
    ],
    deliverables: ["PNG / JPG (platform sizes)", "Carousel slide sets", "Story & reel covers", "Editable PSD or Canva template"],
    faqs: [
      { q: "What size should an Instagram post be?", a: "For the feed, 1080×1350 px (4:5 portrait) takes up the most screen space. Stories and reels use 1080×1920 px (9:16). We export every design in the sizes you need." },
      { q: "Can you write the captions too?", a: "Yes. We can add captions and hashtags for each post as part of the package or as an add-on." },
      { q: "Can I edit the designs myself later?", a: "Yes. We can provide editable Photoshop files or Canva templates so you can change text and prices yourself." },
      { q: "Do you post on my accounts?", a: "Design-only packages deliver files to you. If you want us to schedule and post them, see our social media management service." },
    ],
    related: ["monthly-social-media-posts", "social-media-management", "short-form-video-editing", "youtube-thumbnail-design"],
  },

  "social-media-management": {
    slug: "social-media-management",
    kind: "design",
    category: "Social Media",
    title: "Social Media Management for Small Businesses",
    shortTitle: "Social Media Management",
    metaTitle: "Affordable Social Media Management for Small Business",
    metaDescription:
      "Done-for-you social media management: content calendar, post design, captions, scheduling and monthly reports for Instagram, Facebook, LinkedIn, TikTok.",
    badge: "Done-For-You",
    heroHeading: "Affordable Social Media Management for Small Businesses",
    heroSubheading:
      "We plan, design, write and schedule your posts every month — so your pages stay active and on-brand while you run your business.",
    turnaround: "Monthly plan",
    summary:
      "Posting consistently is the hardest part of social media for a busy owner. Our management service handles the whole month: we plan a content calendar around your offers and seasons, design every post and reel, write captions and hashtags, schedule everything, and send you a simple monthly report showing what worked.",
    keyTakeaways: [
      "A monthly content calendar you approve before anything is posted.",
      "All posts designed in-house — no stock templates reused across clients.",
      "Captions, hashtags and scheduling handled for you on each platform.",
      "Monthly report with reach, engagement and top posts, plus next month's plan.",
    ],
    included: [
      { title: "Content strategy", desc: "Content pillars and a monthly calendar based on your goals, offers and holidays." },
      { title: "Post & reel design", desc: "Custom static posts, carousels, stories and short videos." },
      { title: "Copywriting", desc: "Captions, calls-to-action and researched hashtags for each post." },
      { title: "Scheduling & posting", desc: "Posts scheduled at the best times for Instagram, Facebook, LinkedIn and TikTok." },
      { title: "Community support", desc: "Optional comment and message monitoring with replies you approve." },
      { title: "Monthly reporting", desc: "A clear summary of reach, engagement, follower growth and recommendations." },
    ],
    idealFor: ["Local businesses", "Restaurants & cafés", "Clinics & salons", "Real estate agencies", "Schools & academies", "E-commerce brands"],
    processSteps: [
      { step: "01", title: "Onboarding call", desc: "We learn your business, customers, offers and goals, and get access to your pages." },
      { step: "02", title: "Content calendar", desc: "You receive the month's plan with post topics and dates to approve." },
      { step: "03", title: "Design & schedule", desc: "We create every post and schedule it after your approval." },
      { step: "04", title: "Report & improve", desc: "At month end, we report results and adjust the next month's plan." },
    ],
    packages: [
      { name: "Starter", scope: ["2 platforms", "12 posts per month (3 per week)", "Captions & hashtags", "Monthly report"] },
      { name: "Growth", scope: ["3 platforms", "20 posts incl. 4 reels", "Stories each week", "Comment monitoring"] },
      { name: "Premium", scope: ["4 platforms", "30 posts incl. 8 reels", "Ad creative support", "Strategy call each month"] },
    ],
    deliverables: ["Monthly content calendar", "Designed posts & reels", "Captions & hashtags", "Scheduled posts", "Monthly performance report"],
    faqs: [
      { q: "How many posts per month do I need?", a: "Most small businesses do well with 12–20 posts a month (3–5 per week) plus stories. Consistency matters more than volume, so we recommend a number you can keep up every month." },
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, LinkedIn and TikTok. We can also prepare content for Pinterest and Google Business Profile posts." },
      { q: "Do I approve posts before they go live?", a: "Yes. You approve the monthly calendar and can review designs before they're scheduled." },
      { q: "Is paid advertising included?", a: "Management packages cover organic content. We can design ad creatives, and running paid ads can be added separately." },
    ],
    related: ["monthly-social-media-posts", "social-media-post-design", "ai-video-ads", "short-form-video-editing"],
  },

  "monthly-social-media-posts": {
    slug: "monthly-social-media-posts",
    kind: "design",
    category: "Social Media",
    title: "Monthly Social Media Posts Package",
    shortTitle: "Monthly Social Media Posts",
    metaTitle: "Monthly Social Media Posts Package — 12, 20 or 30 Designs",
    metaDescription:
      "A full month of custom social media posts in one batch: 12, 20 or 30 on-brand posters, carousels and stories with captions, ready to schedule.",
    badge: "Monthly Content",
    heroHeading: "Monthly Social Media Posts — A Full Month of Designs in One Batch",
    heroSubheading:
      "Get 12, 20 or 30 custom posters and posts every month, planned around your offers, holidays and promotions — ready for you to schedule.",
    turnaround: "Delivered monthly",
    summary:
      "If you prefer to post yourself but don't have time to design, a monthly posts package is the simplest option. Each month we plan topics with you, design a full batch of matching posters, carousels and stories, and deliver them together with captions, so your whole month is ready in one go.",
    keyTakeaways: [
      "A full month of content delivered in one batch — schedule it in an afternoon.",
      "Posts planned around your offers, seasonal events and local holidays.",
      "One consistent design style so your feed looks professional.",
      "Captions and hashtags included, ready to copy and paste.",
    ],
    included: [
      { title: "Monthly topic plan", desc: "A list of post ideas for the month, based on your services, offers and important dates." },
      { title: "Promotional posters", desc: "Offer, discount and product posters designed to drive enquiries." },
      { title: "Educational posts", desc: "Tips, FAQs and carousels that build trust with your audience." },
      { title: "Seasonal & festival posts", desc: "Eid, Ramadan, Independence Day, Christmas, New Year and other key dates." },
      { title: "Story versions", desc: "Vertical versions of key posts for Instagram and Facebook stories." },
      { title: "Captions & hashtags", desc: "Ready-to-use captions for every design." },
    ],
    idealFor: ["Shops & retailers", "Restaurants", "Clinics & pharmacies", "Educational institutes", "Real estate agents", "Freelancers & coaches"],
    processSteps: [
      { step: "01", title: "Monthly planning", desc: "Share this month's offers and events; we suggest a topic list." },
      { step: "02", title: "Batch design", desc: "We design the full set of posts in one consistent style." },
      { step: "03", title: "Review", desc: "You review the batch and request edits." },
      { step: "04", title: "Delivery", desc: "Download all posts, story versions and captions, organised by date." },
    ],
    packages: [
      { name: "12 Posts / Month", scope: ["12 designs (3 per week)", "Captions included", "Story versions of 4 posts"] },
      { name: "20 Posts / Month", scope: ["20 designs incl. 4 carousels", "Captions & hashtags", "Story versions of 8 posts"] },
      { name: "30 Posts / Month", scope: ["30 designs (daily posting)", "Carousels + festival posts", "Story versions of all posts"] },
    ],
    deliverables: ["PNG / JPG posts", "Carousel slide sets", "Story versions (9:16)", "Captions document", "Editable source files"],
    faqs: [
      { q: "What's the difference between this and social media management?", a: "With the monthly posts package you receive the designs and captions and post them yourself. With management, we also schedule and post them for you and send a monthly report." },
      { q: "Can I change a design after delivery?", a: "Yes. Revisions are included, and you can request text or price changes during the month." },
      { q: "Can you include my product photos?", a: "Yes. Send your photos and we'll edit and use them in the designs. We can also use licensed stock images where needed." },
      { q: "Can posts be in English and Urdu?", a: "Yes. We can design posts in English, Urdu or both, depending on your audience." },
    ],
    related: ["social-media-management", "social-media-post-design", "short-form-video-editing", "flyer-design"],
  },

  "short-form-video-editing": {
    slug: "short-form-video-editing",
    kind: "design",
    category: "Video",
    title: "Short-Form Video Editing for Reels, TikTok & Shorts",
    shortTitle: "Social Media Video Editing",
    metaTitle: "Reels & TikTok Video Editing Service for Businesses",
    metaDescription:
      "Video editing for Instagram Reels, TikTok and YouTube Shorts: hooks, captions, motion graphics, music and branding. Send raw clips, get finished videos.",
    badge: "Video",
    heroHeading: "Reels, TikTok & YouTube Shorts Video Editing for Businesses",
    heroSubheading:
      "Send us your raw phone clips — we turn them into short, captioned, on-brand videos built to hold attention in the first three seconds.",
    turnaround: "48–72 Hours",
    summary:
      "Short vertical video is now central to reach on Instagram, TikTok and YouTube. We edit your raw footage into 15–60 second videos with a strong opening hook, burned-in captions, branded text, music, transitions and a clear call to action — exported in 9:16 at the right quality for each platform.",
    keyTakeaways: [
      "Vertical 9:16 edits optimised for Reels, TikTok and Shorts.",
      "Animated captions so videos work with the sound off.",
      "Hook-first editing: the strongest moment goes in the first 3 seconds.",
      "Your logo, colours and fonts applied consistently across every video.",
    ],
    included: [
      { title: "Cutting & pacing", desc: "Remove pauses and mistakes and keep the video fast and engaging." },
      { title: "Captions & text", desc: "Animated subtitles and on-screen headlines in your brand style." },
      { title: "Music & sound", desc: "Trending-style music, sound effects and audio clean-up." },
      { title: "Motion graphics", desc: "Animated logo, lower thirds, product callouts and transitions." },
      { title: "Covers & thumbnails", desc: "A designed cover frame for each reel so your grid stays tidy." },
      { title: "Repurposing", desc: "Cut one long video or podcast into multiple short clips." },
    ],
    idealFor: ["Coaches & creators", "Restaurants & food", "Real estate tours", "Product brands", "Clinics & salons", "Podcasters"],
    processSteps: [
      { step: "01", title: "Upload footage", desc: "Share raw clips via Google Drive, WeTransfer or WhatsApp." },
      { step: "02", title: "First edit", desc: "We edit the first version with captions, music and branding." },
      { step: "03", title: "Revisions", desc: "You request changes to text, timing or music." },
      { step: "04", title: "Export", desc: "Final MP4 files in 9:16, plus cover images." },
    ],
    packages: [
      { name: "Single Reel", scope: ["1 edited video up to 60s", "Captions + music", "2 revision rounds"] },
      { name: "Content Pack", scope: ["8 reels per month", "Consistent caption style", "Cover images included"] },
      { name: "Repurpose Pack", scope: ["1 long video → 10 shorts", "Hooks & captions per clip", "Titles & descriptions"] },
    ],
    deliverables: ["MP4 1080×1920 (9:16)", "Square / 4:5 versions on request", "Reel cover images", "Caption (SRT) files"],
    faqs: [
      { q: "How long should a reel or TikTok be?", a: "For most businesses, 15–45 seconds works well. The video should deliver its main point quickly and end with a clear call to action." },
      { q: "Can you edit videos filmed on a phone?", a: "Yes. Most of the footage we edit is shot on phones. We also correct colour and clean up audio where possible." },
      { q: "Do you provide music?", a: "We use royalty-free music, or you can add trending audio inside the app when you post." },
      { q: "Can you create videos without footage?", a: "Yes — see our AI video ads service, where we create videos using AI visuals, stock footage, animation and voiceover." },
    ],
    related: ["ai-video-ads", "social-media-management", "youtube-thumbnail-design", "monthly-social-media-posts"],
  },

  "ai-video-ads": {
    slug: "ai-video-ads",
    kind: "design",
    category: "Video",
    title: "AI Video Ads & AI Videos for Social Media",
    shortTitle: "AI Videos for Social Media",
    metaTitle: "AI Video Ads & AI UGC Videos for Social Media",
    metaDescription:
      "AI video ads, AI UGC-style videos and product promos for Instagram, TikTok and Facebook — scripted, voiced and edited by a human. No filming needed.",
    badge: "Trending",
    heroHeading: "AI Video Ads & AI-Generated Videos for Social Media",
    heroSubheading:
      "Product promos, AI UGC-style ads, explainer videos and animated posts — created with the latest AI video tools, then scripted, edited and branded by a human.",
    turnaround: "3–5 Days",
    summary:
      "AI video tools make it possible to produce ad videos without a camera crew, but raw AI clips often look inconsistent and off-brand. We combine AI-generated visuals, AI voiceover, stock footage and motion graphics with real editing skills — writing the script, keeping your product accurate and making sure every video follows your brand and the platform's ad rules.",
    keyTakeaways: [
      "No filming needed — great for testing several ad ideas quickly.",
      "Scripts written around a clear hook, benefit and call-to-action.",
      "Human editing keeps faces, products and text consistent across scenes.",
      "Delivered in 9:16, 4:5 and 1:1 for Reels, TikTok, Stories and feed ads.",
    ],
    included: [
      { title: "Ad scripts & hooks", desc: "Short scripts with several opening hooks so you can test what works." },
      { title: "AI UGC-style videos", desc: "Testimonial-style or presenter videos using AI avatars where appropriate, clearly for advertising use." },
      { title: "Product promo videos", desc: "Animated product showcases using your photos and AI-generated scenes." },
      { title: "AI voiceover", desc: "Natural voiceover in English, Urdu, Arabic and other languages." },
      { title: "Animated posts", desc: "Turn static posters into short animated videos for more reach." },
      { title: "Ad variations", desc: "Multiple versions with different hooks, lengths and formats." },
    ],
    idealFor: ["E-commerce & dropshipping", "Local service businesses", "Apps & SaaS", "Real estate", "Restaurants", "Course creators"],
    processSteps: [
      { step: "01", title: "Brief & script", desc: "Tell us the product, audience and offer. We write a script and hooks for approval." },
      { step: "02", title: "AI production", desc: "We generate scenes, voiceover and visuals with AI video tools." },
      { step: "03", title: "Human edit", desc: "We edit, brand, caption and fix any AI inconsistencies." },
      { step: "04", title: "Deliver variations", desc: "Final videos in every ad format, ready to upload." },
    ],
    packages: [
      { name: "Single AI Ad", scope: ["1 video up to 30s", "Script + voiceover", "9:16 + 1:1 formats"] },
      { name: "Ad Testing Pack", scope: ["3 videos, 3 different hooks", "Captions & branding", "All ad formats"] },
      { name: "Monthly AI Video", scope: ["8 AI videos per month", "Mix of ads & organic", "Monthly ideas list"] },
    ],
    deliverables: ["MP4 9:16 / 4:5 / 1:1", "Script document", "Voiceover audio file", "Caption (SRT) files"],
    faqs: [
      { q: "Are AI video ads allowed on Facebook and TikTok?", a: "Yes, AI-generated ads can run on these platforms, but they must follow each platform's advertising policies, and some platforms require labelling AI-generated content. We follow those rules and avoid misleading claims." },
      { q: "Will it look obviously AI-generated?", a: "We edit every video to reduce common AI artifacts and keep products and text accurate. For some uses, a clearly stylised look works better, and we'll advise you on that." },
      { q: "Can you use my real product?", a: "Yes. We use your product photos so the product shown matches what customers receive." },
      { q: "Do you run the ads too?", a: "We create the videos. Ad campaign management can be discussed separately." },
    ],
    related: ["short-form-video-editing", "social-media-management", "social-media-post-design", "monthly-social-media-posts"],
  },

  "flyer-design": {
    slug: "flyer-design",
    kind: "design",
    category: "Print Design",
    title: "Custom Flyer Design Service — Print-Ready",
    shortTitle: "Flyer Design",
    metaTitle: "Custom Flyer Design Service — Print-Ready & Social Sizes",
    metaDescription:
      "Flyer design for events, businesses and promotions. Delivered print-ready (CMYK, 300 DPI, bleed) plus social media versions and editable files.",
    badge: "Print Design",
    heroHeading: "Custom Flyer Design — Print-Ready and Social Media Ready",
    heroSubheading:
      "Event, restaurant, real estate and promotional flyers designed to be read in seconds — delivered with bleed for printing and as social media posts.",
    turnaround: "24–48 Hours",
    summary:
      "A flyer has a few seconds to get its message across. We design flyers with one clear headline, a strong offer and an easy call to action, then set them up correctly for printing — CMYK colour, 300 DPI images, 0.125\" (3 mm) bleed and safe margins — so your printer accepts the file first time.",
    keyTakeaways: [
      "Common sizes: A5, A4, US Letter (8.5×11\"), 4×6\" and 5×7\" — or custom.",
      "Print file in CMYK with 3 mm / 0.125\" bleed and crop marks.",
      "Matching Instagram and WhatsApp versions included on request.",
      "Single-sided or double-sided layouts.",
    ],
    included: [
      { title: "Event flyers", desc: "Concerts, seminars, parties, sports and community events." },
      { title: "Business promo flyers", desc: "Offers, grand openings, sales and service promotions." },
      { title: "Real estate flyers", desc: "Property listings, open houses and agent marketing." },
      { title: "Restaurant flyers", desc: "Menus, deals and delivery flyers." },
      { title: "Digital flyers", desc: "Versions sized for Instagram, Facebook and WhatsApp sharing." },
      { title: "Door hangers & leaflets", desc: "Leaflets, inserts and door hangers in custom sizes." },
    ],
    idealFor: ["Event organisers", "Restaurants", "Real estate agents", "Schools & academies", "Gyms", "Local service businesses"],
    processSteps: [
      { step: "01", title: "Send the details", desc: "Text, size, photos, logo and any print shop requirements." },
      { step: "02", title: "Design concept", desc: "We design the flyer and send a preview." },
      { step: "03", title: "Revisions", desc: "Adjust text, colours or layout." },
      { step: "04", title: "Print files", desc: "Receive print PDF with bleed, plus PNG/JPG for social." },
    ],
    packages: [
      { name: "Single-Sided", scope: ["1 flyer design", "Print PDF + PNG", "2 revisions"] },
      { name: "Double-Sided", scope: ["Front + back design", "Print PDF with bleed", "Social version included"] },
      { name: "Flyer Set", scope: ["3 flyers in one style", "Print + social sizes", "Editable source file"] },
    ],
    deliverables: ["Print PDF (CMYK, bleed, crop marks)", "PNG / JPG (RGB)", "Adobe Illustrator (.AI)", "Instagram & WhatsApp sizes"],
    faqs: [
      { q: "What is bleed and why does my flyer need it?", a: "Bleed is extra background (usually 0.125\" or 3 mm) beyond the trim line. Printers cut slightly outside or inside the line, so bleed prevents thin white edges on the finished flyer." },
      { q: "What resolution should a flyer be for printing?", a: "300 DPI at the final print size. A flyer for A4 printing should be about 2480×3508 pixels, plus bleed." },
      { q: "Can you print the flyers for me?", a: "We supply print-ready files that you can send to any local or online print shop." },
      { q: "Can you redesign my old flyer?", a: "Yes. Send a photo or file of your current flyer and we'll rebuild and improve it — see our design recreation service." },
    ],
    related: ["brochure-design", "billboard-design", "menu-design", "recreate-design-in-illustrator"],
  },

  "billboard-design": {
    slug: "billboard-design",
    kind: "design",
    category: "Print Design",
    title: "Billboard Design Service",
    shortTitle: "Billboard Design",
    metaTitle: "Billboard Design Service — Large-Format Print-Ready Files",
    metaDescription:
      "Billboard and outdoor ad design built to be read in seconds, with correct large-format sizing and setup for printers and digital billboard screens.",
    badge: "Large Format",
    heroHeading: "Billboard Design That's Readable From the Road",
    heroSubheading:
      "Bold outdoor advertising for billboards, hoardings, bus shelters and digital screens — designed for fast reading and set up to your printer's exact specs.",
    turnaround: "48–72 Hours",
    summary:
      "Drivers see a billboard for only a few seconds, so the design must be simple: one message, large type, strong contrast and a clear brand. We design billboards that follow outdoor advertising best practice and prepare large-format files at the correct scale and resolution for vinyl, flex or digital billboard screens.",
    keyTakeaways: [
      "Keep it short: a headline of about seven words or fewer is easier to read at speed.",
      "Large-format files are usually built at a reduced scale (e.g. 1:10) at the right effective resolution.",
      "Vector logo and text stay sharp at any size.",
      "Separate exports for printed billboards (CMYK) and digital screens (RGB, exact pixel size).",
    ],
    included: [
      { title: "Roadside billboards", desc: "Standard 48×14 ft bulletins, posters and custom hoarding sizes." },
      { title: "Digital billboards", desc: "Static and simple animated designs at the screen's exact pixel dimensions." },
      { title: "Bus shelters & streetside", desc: "Transit ads, mall panels and backlit displays." },
      { title: "Shop signage", desc: "Shopfront panaflex, signboards and wall graphics." },
      { title: "Event backdrops", desc: "Step-and-repeat, stage backdrops and large banners." },
      { title: "Print preflight", desc: "File checks against your printer's template before production." },
    ],
    idealFor: ["Real estate developers", "Schools & universities", "Restaurants & retail", "Political & community campaigns", "Event organisers", "Advertising agencies"],
    processSteps: [
      { step: "01", title: "Get printer specs", desc: "Share the billboard size and your printer's or media owner's template." },
      { step: "02", title: "Concept", desc: "We create a bold layout and test it for readability at small size." },
      { step: "03", title: "Revisions", desc: "Refine message, imagery and contact details." },
      { step: "04", title: "Production files", desc: "Large-format PDF/TIFF built to spec, plus a mockup." },
    ],
    packages: [
      { name: "Single Billboard", scope: ["1 billboard design", "Production file to spec", "Realistic mockup"] },
      { name: "Campaign Set", scope: ["Billboard + 2 sizes", "Matching social post", "Production files"] },
      { name: "Digital Screen Pack", scope: ["Static + animated version", "Exact pixel sizes", "Loop-ready MP4"] },
    ],
    deliverables: ["Large-format print PDF / TIFF", "Vector .AI master", "Digital screen JPG / MP4", "Billboard mockup image"],
    faqs: [
      { q: "What resolution should a billboard design be?", a: "Billboards are viewed from far away, so they don't need 300 DPI at full size. Files are often built at 1:10 scale and the effective resolution depends on the printer — always follow your printer's template, and we'll set it up accordingly." },
      { q: "How much text should a billboard have?", a: "As little as possible — usually a short headline, your logo and one contact detail such as a website or phone number." },
      { q: "Can you design for a digital billboard?", a: "Yes. We design to the screen's exact pixel size and can make a short looping animation if the screen supports it." },
      { q: "Can you turn my AI-generated image into a billboard?", a: "Yes. We rebuild and upscale AI artwork so it holds up at large format — see our AI artwork recreation service." },
    ],
    related: ["flyer-design", "banner-artwork", "ai-artwork-recreation", "logo-design"],
  },

  "logo-design": {
    slug: "logo-design",
    kind: "design",
    category: "Branding",
    title: "Custom Logo Design With Vector Source Files",
    shortTitle: "Logo Design",
    metaTitle: "Custom Logo Design With Vector Files (AI, SVG, EPS)",
    metaDescription:
      "Custom logo design for small businesses with full vector files (AI, SVG, EPS, PDF) and colour versions for print, signage and social media.",
    badge: "Branding",
    heroHeading: "Custom Logo Design — With Every Vector File You'll Ever Need",
    heroSubheading:
      "An original logo for your business, delivered with the files printers, sign makers and web developers ask for — not just a PNG.",
    turnaround: "3–5 Days",
    summary:
      "A logo has to work everywhere: on a phone screen, a shop sign, a t-shirt and a business card. We design original logos in Adobe Illustrator and deliver the full file set — vector AI, SVG, EPS and PDF, transparent PNGs, colour, black and white versions — so you never have to search for 'the right file' again.",
    keyTakeaways: [
      "Original concepts drawn in Adobe Illustrator.",
      "Full vector file set: AI, SVG, EPS, PDF + transparent PNG.",
      "Colour, single-colour, black and white (reversed) versions.",
      "Optional mini brand guide with colours (HEX, RGB, CMYK) and fonts.",
    ],
    included: [
      { title: "Logo concepts", desc: "Several initial directions based on your brief." },
      { title: "Refinement", desc: "Revisions on your chosen concept until it's right." },
      { title: "Logo variations", desc: "Horizontal, stacked and icon-only versions." },
      { title: "Colour versions", desc: "Full colour, one colour, black and white." },
      { title: "Social media kit", desc: "Profile picture and cover-photo versions." },
      { title: "Mini brand guide", desc: "Colour codes, fonts and usage tips." },
    ],
    idealFor: ["New businesses", "Rebrands", "Restaurants & cafés", "Clothing brands", "Consultants", "Online stores"],
    processSteps: [
      { step: "01", title: "Brief", desc: "Tell us your business name, audience, style and examples you like." },
      { step: "02", title: "Concepts", desc: "We present initial logo directions." },
      { step: "03", title: "Refine", desc: "Choose a direction and we refine it with you." },
      { step: "04", title: "Brand files", desc: "Receive the full logo package and brand guide." },
    ],
    packages: [
      { name: "Basic", scope: ["2 concepts", "3 revision rounds", "Vector + PNG files"] },
      { name: "Standard", scope: ["3 concepts", "All logo variations", "Social media kit"] },
      { name: "Brand Starter", scope: ["4 concepts", "Mini brand guide", "Business card design"] },
    ],
    deliverables: ["Adobe Illustrator (.AI)", "SVG / EPS / PDF vectors", "Transparent PNG", "Brand colour codes (HEX/RGB/CMYK)"],
    faqs: [
      { q: "Do I own the logo?", a: "Yes. After final payment, you receive full ownership and all source files of the final logo." },
      { q: "Can you redraw my existing logo instead?", a: "Yes. If you already have a logo but only a blurry image, our logo vectorization service rebuilds it as a clean vector." },
      { q: "Can you turn an AI-generated logo into a real logo?", a: "Yes. AI logos often have uneven lines and broken letters. We redraw them by hand as clean, scalable vector logos — see AI image to vector." },
      { q: "Which file should I send to a printer?", a: "Usually the vector PDF or EPS. Web developers often prefer SVG, and social media uses PNG." },
    ],
    related: ["logo-vectorization", "ai-image-to-vector", "graphic-design-services", "business-card-files"],
  },

  "brochure-design": {
    slug: "brochure-design",
    kind: "design",
    category: "Print Design",
    title: "Brochure Design Service — Bi-Fold & Tri-Fold",
    shortTitle: "Brochure Design",
    metaTitle: "Tri-Fold & Bi-Fold Brochure Design Service — Print-Ready",
    metaDescription:
      "Professional tri-fold, bi-fold and multi-page brochure design. Correct panel sizes, folds, bleed and CMYK setup, delivered print-ready with editable files.",
    badge: "Print Design",
    heroHeading: "Tri-Fold, Bi-Fold & Multi-Page Brochure Design",
    heroSubheading:
      "Clear, professional brochures and company profiles — laid out to the correct fold panels and delivered ready for your printer.",
    turnaround: "3–5 Days",
    summary:
      "Brochures fail at the printer more often than any other job because of fold panels. In a tri-fold, the inside panel must be slightly narrower so it folds in cleanly. We design to the correct panel widths, bleed and safe zones, and lay out your content so it reads in the right order when folded.",
    keyTakeaways: [
      "Correct panel widths for tri-folds (the fold-in panel is slightly narrower).",
      "Designed in Illustrator or InDesign with bleed and safe margins.",
      "Multi-page brochures and company profiles laid out in spreads.",
      "Digital PDF version for email and WhatsApp sharing.",
    ],
    included: [
      { title: "Tri-fold brochures", desc: "US Letter and A4 tri-folds for services, clinics and events." },
      { title: "Bi-fold brochures", desc: "Simple four-panel brochures and price lists." },
      { title: "Company profiles", desc: "Multi-page company profile and catalogue design." },
      { title: "Product catalogues", desc: "Product grids, specs and price pages." },
      { title: "Content layout", desc: "We organise and edit your text so it's easy to read." },
      { title: "Digital brochure", desc: "Lightweight PDF for email and website download." },
    ],
    idealFor: ["Clinics & hospitals", "Schools", "Real estate projects", "Manufacturers", "Travel agencies", "Corporate companies"],
    processSteps: [
      { step: "01", title: "Content & size", desc: "Send text, photos, logo and the fold type you need." },
      { step: "02", title: "Layout", desc: "We design the panels and send a flat proof and folded mockup." },
      { step: "03", title: "Revisions", desc: "Adjust content and layout." },
      { step: "04", title: "Print files", desc: "Print-ready PDF plus a digital version." },
    ],
    packages: [
      { name: "Bi-Fold", scope: ["4 panels", "Print PDF + digital PDF", "3 revisions"] },
      { name: "Tri-Fold", scope: ["6 panels", "Folded mockup", "Editable source file"] },
      { name: "Company Profile", scope: ["8–16 pages", "Content layout & editing", "Print + digital PDF"] },
    ],
    deliverables: ["Print PDF (CMYK, bleed)", "Digital PDF", "Adobe Illustrator / InDesign files", "Brochure mockup"],
    faqs: [
      { q: "What size is a standard tri-fold brochure?", a: "Most tri-folds are printed on US Letter (8.5×11\") or A4 paper and folded into three panels. The panel that folds inward is slightly narrower so the brochure closes flat." },
      { q: "Can you write the brochure text?", a: "We can edit and tighten your text, and write short headlines. Full copywriting can be added on request." },
      { q: "Do you supply a folded preview?", a: "Yes. We provide a mockup showing how the brochure looks when folded." },
      { q: "Can I also share it online?", a: "Yes. We export a smaller digital PDF for email, WhatsApp and your website." },
    ],
    related: ["flyer-design", "menu-design", "business-card-files", "graphic-design-services"],
  },

  "menu-design": {
    slug: "menu-design",
    kind: "design",
    category: "Print Design",
    title: "Restaurant Menu Design Service",
    shortTitle: "Menu Design",
    metaTitle: "Restaurant Menu Design Service — Print, Digital & QR",
    metaDescription:
      "Restaurant and café menu design: print menus, menu boards, takeaway and QR digital menus. Easy to read, print-ready, with editable files.",
    badge: "Food & Hospitality",
    heroHeading: "Restaurant & Café Menu Design — Print, Board and QR Menus",
    heroSubheading:
      "Menus that are easy to scan and quietly guide customers to your best dishes — designed for print, wall boards, takeaway and phone screens.",
    turnaround: "2–4 Days",
    summary:
      "Customers scan a menu rather than read it. We organise your dishes into clear sections, highlight your most profitable items and use readable type and food photography where it helps. You receive print-ready files and an editable version so you can update prices without starting over.",
    keyTakeaways: [
      "Clear sections and readable fonts — designed to be scanned quickly.",
      "Highlight boxes for signature and high-margin dishes.",
      "Print menus, wall/menu boards, takeaway leaflets and QR digital menus.",
      "Editable files so price changes are quick.",
    ],
    included: [
      { title: "Dine-in menus", desc: "Single page, folded and booklet menus." },
      { title: "Menu boards", desc: "Wall and counter menu boards and digital menu screens." },
      { title: "Takeaway menus", desc: "Delivery leaflets and folded takeaway menus." },
      { title: "QR / digital menu", desc: "Mobile-friendly PDF or image menus for QR codes." },
      { title: "Food photo editing", desc: "Retouching and background clean-up of your dish photos." },
      { title: "Social media versions", desc: "Menu highlights and deals as posts and stories." },
    ],
    idealFor: ["Restaurants", "Cafés & bakeries", "Fast food & takeaways", "Food trucks", "Hotels", "Cloud kitchens"],
    processSteps: [
      { step: "01", title: "Send your menu", desc: "Share items, prices, photos, logo and the menu sizes you need." },
      { step: "02", title: "Layout", desc: "We organise sections and design the first version." },
      { step: "03", title: "Revise", desc: "Adjust items, prices and highlights." },
      { step: "04", title: "Files", desc: "Print-ready PDF, digital menu and editable source." },
    ],
    packages: [
      { name: "Single Page", scope: ["1–2 sided menu", "Print + digital PDF", "Editable file"] },
      { name: "Full Menu", scope: ["Folded or booklet menu", "Photo editing", "QR digital version"] },
      { name: "Restaurant Kit", scope: ["Menu + menu board", "Takeaway leaflet", "Social media deals posts"] },
    ],
    deliverables: ["Print PDF (CMYK, bleed)", "Mobile digital menu (PDF/JPG)", "Menu board files", "Editable .AI / .PSD"],
    faqs: [
      { q: "Can I update prices myself later?", a: "Yes. We provide an editable file, or we can make updates for you quickly when prices change." },
      { q: "Do you take food photos?", a: "We work remotely, so we edit and retouch the photos you send, and can use suitable licensed stock images where needed." },
      { q: "Can you design a QR code menu?", a: "Yes. We create a phone-friendly menu and the QR code that links to it, plus a table card design." },
      { q: "Can menus be bilingual?", a: "Yes, for example English and Urdu or English and Arabic." },
    ],
    related: ["flyer-design", "social-media-post-design", "brochure-design", "monthly-social-media-posts"],
  },

  "youtube-thumbnail-design": {
    slug: "youtube-thumbnail-design",
    kind: "design",
    category: "Social Media",
    title: "YouTube Thumbnail Design Service",
    shortTitle: "YouTube Thumbnail Design",
    metaTitle: "YouTube Thumbnail Design Service — Click-Worthy Thumbnails",
    metaDescription:
      "Custom YouTube thumbnail design that stands out in search and suggested videos. Bold text, clean cut-outs, 1280×720 delivery and A/B test variations.",
    badge: "Creators",
    heroHeading: "YouTube Thumbnail Design That Gets Noticed",
    heroSubheading:
      "Bold, readable thumbnails designed to stand out in search and suggested videos — with variations you can A/B test.",
    turnaround: "24 Hours",
    summary:
      "Your thumbnail and title decide whether someone clicks. We design thumbnails with a clear focal point, short bold text, clean subject cut-outs and strong contrast, and check that they still read at the small size YouTube shows on phones.",
    keyTakeaways: [
      "Delivered at 1280×720 px (16:9), under YouTube's file size limit.",
      "Designed to be readable at small mobile sizes.",
      "2–3 variations available for YouTube's thumbnail testing.",
      "Consistent channel style across all videos.",
    ],
    included: [
      { title: "Video thumbnails", desc: "Custom thumbnails for each upload." },
      { title: "Variations for testing", desc: "Alternative versions for A/B tests." },
      { title: "Channel art", desc: "Banner and profile image to match." },
      { title: "Shorts covers", desc: "Vertical cover frames for YouTube Shorts." },
      { title: "Podcast covers", desc: "Episode artwork for Spotify and Apple Podcasts." },
      { title: "Style template", desc: "A reusable template to keep your channel consistent." },
    ],
    idealFor: ["YouTubers", "Educators & coaches", "Podcasters", "Gaming channels", "Tech reviewers", "Businesses on YouTube"],
    processSteps: [
      { step: "01", title: "Send video details", desc: "Title, a few frames or photos and any style references." },
      { step: "02", title: "Design", desc: "We design the thumbnail and variations." },
      { step: "03", title: "Revise", desc: "Quick tweaks to text or colours." },
      { step: "04", title: "Upload", desc: "Receive 1280×720 JPG/PNG files ready to upload." },
    ],
    packages: [
      { name: "Single", scope: ["1 thumbnail", "1 variation", "24-hour delivery"] },
      { name: "Pack of 5", scope: ["5 thumbnails", "Consistent style", "Source files"] },
      { name: "Monthly", scope: ["Thumbnails for every upload", "A/B variations", "Channel art refresh"] },
    ],
    deliverables: ["JPG / PNG 1280×720", "Test variations", "Editable PSD", "Shorts cover (9:16)"],
    faqs: [
      { q: "What is the right YouTube thumbnail size?", a: "1280×720 pixels (16:9). YouTube also limits the thumbnail file size, so we export optimised files." },
      { q: "Can you cut me out of a video frame?", a: "Yes. Send a clear frame or photo and we'll cut out the subject and enhance it." },
      { q: "How much text should a thumbnail have?", a: "Usually three to five words at most. The thumbnail should complement the title, not repeat it." },
      { q: "Do you edit the videos too?", a: "Yes — see our short-form video editing service." },
    ],
    related: ["short-form-video-editing", "social-media-post-design", "ai-video-ads", "graphic-design-services"],
  },

  "recreate-design-in-illustrator": {
    slug: "recreate-design-in-illustrator",
    kind: "design",
    category: "Recreation",
    title: "Recreate Any Design in Adobe Illustrator",
    shortTitle: "Design Recreation in Illustrator",
    metaTitle: "Recreate Any Design in Illustrator — Editable Vector Files",
    metaDescription:
      "We recreate designs from photos, screenshots, PDFs, Canva or AI tools in Adobe Illustrator as editable vector files with real fonts, ready to print.",
    badge: "Most Requested",
    heroHeading: "Recreate Any Design in Adobe Illustrator — Fully Editable",
    heroSubheading:
      "Lost the original file? Only have a photo, screenshot, Canva export or AI-generated image? We rebuild it in Illustrator with real fonts and clean vector shapes, so you can edit and print it.",
    turnaround: "24–48 Hours",
    summary:
      "Many businesses only have a flattened image of their flyer, signboard, label or AI design. You can't change the text or print it large. We look at your image and rebuild the whole design in Adobe Illustrator: we match or replace fonts, redraw logos and shapes as vectors, and separate everything into organised layers. You get an editable file that prints sharply at any size.",
    keyTakeaways: [
      "Rebuilt by hand in Illustrator — not an auto-trace that leaves messy shapes.",
      "Text recreated as real, editable type with matched or similar fonts.",
      "Works from photos, screenshots, PDFs, Canva, Midjourney, ChatGPT and other AI tools.",
      "Delivered print-ready in CMYK with bleed, plus SVG/EPS/PDF.",
    ],
    included: [
      { title: "AI design recreation", desc: "Turn designs from ChatGPT, Midjourney, Gemini, Ideogram or Canva AI into editable vector layouts." },
      { title: "Flyer & poster rebuilds", desc: "Recreate an old flyer or poster from a photo so you can update it." },
      { title: "Signboard & banner files", desc: "Rebuild shop signs and banners at full size for the printer." },
      { title: "Label & packaging rebuilds", desc: "Recreate labels from a photo of the product, ready for a new print run." },
      { title: "Font matching", desc: "Identify and match fonts, or redraw custom lettering." },
      { title: "Clean layer structure", desc: "Named, organised layers so any designer can edit the file." },
    ],
    idealFor: ["Businesses that lost original files", "Print shops & sign makers", "Etsy & POD sellers", "People who designed with AI tools", "Canva users who need print files", "Agencies outsourcing redraws"],
    processSteps: [
      { step: "01", title: "Send the image", desc: "Share the best image you have, plus the final size and where it will be printed." },
      { step: "02", title: "Review & quote", desc: "We check the detail level and confirm price and turnaround." },
      { step: "03", title: "Rebuild in Illustrator", desc: "We recreate text, shapes, logos and colours by hand." },
      { step: "04", title: "Editable files", desc: "Receive layered .AI plus print PDF, SVG and PNG." },
    ],
    packages: [
      { name: "Simple", scope: ["Logo, label or simple layout", "Editable vector file", "Print PDF"] },
      { name: "Standard", scope: ["Flyer, poster or menu page", "Matched fonts", "Print + web exports"] },
      { name: "Complex", scope: ["Detailed illustration or packaging", "Multiple elements & effects", "Full print setup"] },
    ],
    deliverables: ["Layered Adobe Illustrator (.AI)", "Print PDF (CMYK, bleed)", "SVG / EPS", "High-res PNG"],
    faqs: [
      { q: "Can you recreate a design from a photo taken on my phone?", a: "Yes, as long as the details are visible. A straight, well-lit photo gives the best result; we redraw everything by hand, so blur in the photo doesn't carry into the final file." },
      { q: "Will the text be editable?", a: "Yes. We recreate text as real type using the same or a very similar font, so you can change words, prices and phone numbers." },
      { q: "Can you convert a Canva design to Illustrator?", a: "Yes. Send the Canva export or a link and we rebuild it as an editable Illustrator file with proper print settings." },
      { q: "Is this different from auto-tracing?", a: "Yes. Auto-trace tools create thousands of messy points and can't recreate text. We draw shapes and type by hand for clean, lightweight files." },
    ],
    related: ["ai-image-to-vector", "ai-artwork-recreation", "logo-vectorization", "print-on-demand-design-fix"],
  },

  "print-on-demand-design-fix": {
    slug: "print-on-demand-design-fix",
    kind: "design",
    category: "Recreation",
    title: "Print-on-Demand Design Fix for Printify, Printful & DTF",
    shortTitle: "POD Design Fix (Printify / DTF)",
    metaTitle: "Fix Designs for Printify, Printful & DTF — Print-Ready Files",
    metaDescription:
      "Design rejected or blurry on Printify, Printful, Etsy or DTF? We fix AI and low-res designs: vector redraw, true transparency and 300 DPI sizing.",
    badge: "POD Sellers",
    heroHeading: "Fix Your Print-on-Demand Designs for Printify, Printful & DTF",
    heroSubheading:
      "Blurry previews, low-resolution warnings, white boxes around designs or messy edges? We rebuild your design so it prints cleanly on shirts, mugs, stickers and posters.",
    turnaround: "12–24 Hours",
    summary:
      "Print-on-demand platforms and DTF printers need large, transparent, high-resolution files. AI-generated and downloaded images are usually too small, have fake transparency or soft edges that print badly. We redraw or rebuild the design, remove backgrounds properly, size it to the product's print area at 300 DPI and check colours, so your product prints the way it looks in the mockup.",
    keyTakeaways: [
      "Sized to each product's print area at 300 DPI (e.g. large shirt front areas).",
      "Real transparent backgrounds — no white boxes or semi-transparent halos.",
      "Clean edges and minimum line widths that hold up on DTF and DTG.",
      "Vector redraw where needed so the design scales to any product.",
    ],
    included: [
      { title: "Low-resolution fixes", desc: "Rebuild or redraw designs that trigger low-DPI warnings." },
      { title: "Background removal", desc: "True transparency with clean edges for apparel printing." },
      { title: "DTF / DTG prep", desc: "Remove semi-transparent pixels, thicken thin lines and check colours." },
      { title: "Sticker cut lines", desc: "Add die-cut contours with the right offset for sticker printing." },
      { title: "Multi-product sizing", desc: "Export versions for shirts, hoodies, mugs, totes and posters." },
      { title: "AI text fixes", desc: "Replace garbled AI-generated lettering with clean, real text." },
    ],
    idealFor: ["Etsy sellers", "Shopify + Printify stores", "Printful stores", "Amazon Merch sellers", "DTF print shops", "Merch brands"],
    processSteps: [
      { step: "01", title: "Send the design", desc: "Share the file, the platform and the products you sell." },
      { step: "02", title: "Diagnose", desc: "We check why it fails: resolution, transparency, edges or colours." },
      { step: "03", title: "Rebuild", desc: "Redraw or repair the design and size it for each product." },
      { step: "04", title: "Upload-ready files", desc: "Transparent PNG at 300 DPI plus vector master." },
    ],
    packages: [
      { name: "Single Fix", scope: ["1 design repaired", "Transparent 300 DPI PNG", "1 product size"] },
      { name: "Product Set", scope: ["1 design, all product sizes", "Vector master file", "Sticker cut line"] },
      { name: "Bulk Listing", scope: ["10+ designs", "Batch discount", "Consistent export naming"] },
    ],
    deliverables: ["Transparent PNG (300 DPI)", "Vector SVG / EPS / AI", "Sticker cut-line PDF", "Product-specific sizes"],
    faqs: [
      { q: "Why does Printify say my design is low resolution?", a: "The file has too few pixels for the size you placed it. At 300 DPI, a 12-inch-wide shirt print needs about 3600 pixels across. We rebuild the design at that size or as a vector." },
      { q: "Why is there a white box around my design on the shirt?", a: "The background isn't truly transparent. We remove it properly and clean the edges so nothing extra prints." },
      { q: "Can you fix designs I made with Midjourney or ChatGPT?", a: "Yes. This is our most common request. We redraw the design and fix any garbled text." },
      { q: "Do you upload products to my store?", a: "We deliver upload-ready files. Store listing help can be discussed separately." },
    ],
    related: ["t-shirt-artwork", "sticker-artwork", "ai-image-to-vector", "recreate-design-in-illustrator"],
  },
};
