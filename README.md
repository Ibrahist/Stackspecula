<div align="center">

<img src="apps/extension/assets/icons/logo.svg" alt="Stackspecula Logo" width="96" height="96" />

# Stackspecula

**Free & open-source web technology profiler that reveals what software and tools power a website.**  
Built with Nuxt 3, Vue 3, TypeScript, Pinia, Tailwind CSS, and Manifest V3 — runs locally in your browser across **Chrome**, **Brave**, **Edge**, and **Firefox**.

🌐 **[https://stackspecula.netlify.app](https://stackspecula.netlify.app)**

[![CI](https://github.com/Ibrahist/Stackspecula/actions/workflows/ci.yml/badge.svg)](https://github.com/Ibrahist/Stackspecula/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Ibrahist/Stackspecula?label=Release&color=2563EB)](https://github.com/Ibrahist/Stackspecula/releases)
[![Categories](<https://img.shields.io/badge/Categories-49%20(817%20Signatures)-2563EB.svg>)](#detection-categories)
[![React Icons](https://img.shields.io/badge/Icons-408%20Self--Hosted%20React%20Icons-0A0A0A.svg)](#-features)
[![Browsers](https://img.shields.io/badge/Browsers-Chrome%20%7C%20Brave%20%7C%20Edge%20%7C%20Firefox-0A0A0A.svg)](#install-in-all-browsers)
[![License: MIT](https://img.shields.io/badge/License-MIT-FACC15.svg)](LICENSE)

[Screenshots](#-screenshots) •
[Features](#-features) •
[Categories](#detection-categories) •
[Install in All Browsers](#-install-in-all-browsers) •
[Architecture](#-architecture--build-pipeline-choice) •
[Permissions](#-permissions-rationale) •
[Commands](#-development--verification-commands) •
[FAQ](#-faq)

</div>

---

## 📸 Screenshots

### Extension Popup — Light & Dark Themes

Stackspecula opens directly into a compact `760px` two-column masonry scanner with **Tech Stack** first followed alphabetically (**A–Z**), colored self-hosted **React Icons** on every category and item, live search, **JSON / CSV / Markdown / Copy** exports, **Dark / Light** theme toggle, and a per-site **On/Off** control.

<table>
  <tr>
    <th align="center">Light Theme</th>
    <th align="center">Dark Theme</th>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/popup-light.png" alt="Stackspecula Extension Popup in Light Mode" width="100%" />
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/popup-dark.png" alt="Stackspecula Extension Popup in Dark Mode" width="100%" />
    </td>
  </tr>
</table>

### Per-Site On/Off Toggle & 49-Category Settings

Pause scanning for any website in one click (**Off for this site**), or customize enabled categories, ignored websites, theme, and custom JSON fingerprints in **Stackspecula Settings**.

<table>
  <tr>
    <th align="center">Per-Site Toggle (Paused State)</th>
    <th align="center">Options &amp; 49 Categories</th>
  </tr>
  <tr>
    <td align="center" width="42%">
      <img src="docs/screenshots/popup-site-off.png" alt="Stackspecula Per-Site Off Toggle State" width="100%" />
    </td>
    <td align="center" width="58%">
      <img src="docs/screenshots/options-page.png" alt="Stackspecula Settings Page with 49 Detection Categories" width="100%" />
    </td>
  </tr>
</table>

---

## ✨ Features

| Capability                                            | Details                                                                                                                                                                                                                                                                                                            |
| :---------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **49 Detection Categories (817 Built-in Signatures)** | Full-stack profiling across Web Frameworks, Web Servers, Search Engines, Caching, Authentication, Video Players, Payment Processors, RUM, Customer Data Platforms, Personalization, A/B Testing, Mobile Frameworks, Digital Asset Management, Surveys, Load Balancers, Form Builders, IaaS, Development, and more. |
| **Automatic Scanning & Pinned Badge Count**           | Automatically scans HTTP/HTTPS pages on navigation and tab switch (`tabs.onUpdated`, `tabs.onActivated`, startup) and displays the live technology count on the pinned toolbar icon without clicking.                                                                                                              |
| **Dedicated Extension Popup**                         | Opens straight into a clean `760px` two-column masonry layout ordered with **Tech Stack** first, then all remaining detected categories sorted alphabetically (**A–Z**) with percentage-free cards.                                                                                                                |
| **408 Self-Hosted React Icons**                       | Bundled inline SVG icons from `react-icons` across all 49 category headers, detected technologies, fonts, and color palette controls — zero external icon requests.                                                                                                                                                |
| **Dark / Light Mode & Per-Site On/Off Switch**        | Instant **Light / Dark** theme toggle in the popup and options page, plus a one-click **On/Off for this site** toggle that adds/removes the active hostname from your ignore list and immediately re-scans.                                                                                                        |
| **High-Accuracy Multi-Signal Engine**                 | Inspects HTTP response headers (including prefix-header matching), cookies, `<meta>` tags, Performance Resource Timing URLs, `iframe[src]`, `link[href]` preload/preconnect hints, head+tail HTML, `:root` CSS variables, DOM, and JS.                                                                             |
| **Font Provenance & CIELAB Color Palette**            | Identifies active font families, weights, and source (`Google Fonts`, `Adobe Fonts`, self-hosted, system) alongside CIELAB-clustered primary colors with click-to-copy `HEX` / `RGB` / `HSL` swatches.                                                                                                             |
| **One-Click Exports & Privacy-First MV3**             | Export scan results as **JSON**, **CSV**, **Markdown**, or a shareable clipboard summary. Single codebase for **Chrome**, **Brave**, **Edge**, and **Firefox** with zero telemetry, zero remote fonts/scripts, and strict MV3 CSP.                                                                                 |

<a id="detection-categories"></a>

### Detection Categories (49 Categories · 817 Built-in Signatures)

Displayed in the popup with **Tech Stack** first, followed alphabetically (**A–Z**):

|  #  | Category                     | What It Detects / Examples                                                                                     |
| :-: | :--------------------------- | :------------------------------------------------------------------------------------------------------------- |
|  1  | **Tech Stack**               | High-level summary of the core frameworks, UI, hosting, CDN, and runtime stack                                 |
|  2  | **A/B Testing**              | Optimizely, VWO, AB Tasty, Kameleoon, Convert, Crazy Egg, Statsig, GrowthBook, SiteSpect, Maxymiser, etc.      |
|  3  | **Advertising**              | Google Ads, Meta Pixel, TikTok Pixel, AdSense, LinkedIn Insight, Taboola, etc.                                 |
|  4  | **Analytics**                | Google Analytics (GA4), Plausible, Matomo, Hotjar, Mixpanel, PostHog, Amplitude, etc.                          |
|  5  | **Authentication**           | Auth0, Clerk, Okta, Amazon Cognito, Microsoft Entra ID, Keycloak, Supabase Auth, NextAuth.js, Stytch, etc.     |
|  6  | **Blogs**                    | WordPress, Ghost, Medium, Substack, Hugo, Jekyll, Hexo, Blogger, etc.                                          |
|  7  | **Caching**                  | Cloudflare Cache, Varnish, Vercel Cache, WP Rocket, WP Super Cache, LiteSpeed Cache, Redis, Memcached, etc.    |
|  8  | **CDN**                      | Cloudflare, Fastly, Amazon CloudFront, jsDelivr, unpkg, Akamai, Vercel Edge, etc.                              |
|  9  | **CMS**                      | WordPress, Shopify, Drupal, Wix, Webflow, Ghost, Strapi, Sanity, Contentful, etc.                              |
| 10  | **Cookie Compliance**        | OneTrust, Cookiebot, CookieYes, Didomi, Complianz, Osano, Usercentrics, Termly, etc.                           |
| 11  | **Customer Data Platform**   | Segment, RudderStack, mParticle, Tealium AudienceStream, Snowplow, Hightouch, Lytics, etc.                     |
| 12  | **Databases**                | PostgreSQL, MySQL, MongoDB, Redis, Supabase, Firebase, PlanetScale, Neon, etc.                                 |
| 13  | **Development**              | Storybook, Swagger UI, Redoc, Scalar, Vite, Parcel, Turbopack, Webpack, Apollo Client, Monaco Editor, etc.     |
| 14  | **Digital Asset Management** | Cloudinary, Imgix, Bynder, Brandfolder, AEM Assets, Acquia DAM, Canto, Frontify, Uploadcare, ImageKit, etc.    |
| 15  | **Ecommerce**                | Shopify, WooCommerce, Magento, BigCommerce, Spree Commerce, Squarespace Commerce, etc.                         |
| 16  | **Feature Management**       | LaunchDarkly, Split.io, Flagsmith, Statsig, GrowthBook, PostHog Feature Flags, Optimizely, Unleash, etc.       |
| 17  | **Font Scripts**             | Google Fonts, Adobe Fonts, Font Awesome, Bootstrap Icons, Bunny Fonts, etc.                                    |
| 18  | **Form Builders**            | Typeform, Jotform, Tally, Google Forms, Formstack, Wufoo, Fillout, Formspree, WPForms, Gravity Forms, etc.     |
| 19  | **Hosting**                  | AWS S3/EC2, Azure App Service, Firebase Hosting, Cloudflare Workers, Hostinger, SiteGround, etc.               |
| 20  | **IaaS**                     | Amazon Web Services, Microsoft Azure, Google Cloud Platform, DigitalOcean, Oracle Cloud, Vultr, Scaleway, etc. |
| 21  | **Issue Trackers**           | Sentry, Bugsnag, Rollbar, Jira, Linear, Raygun, Airbrake, TrackJS, LogRocket, GitHub Issues, etc.              |
| 22  | **JavaScript Frameworks**    | React, Vue.js, Nuxt, Next.js, Angular, Svelte, Astro, Remix, SolidJS, Qwik, etc.                               |
| 23  | **JavaScript Libraries**     | jQuery, Lodash, GSAP, Three.js, Axios, Chart.js, D3.js, Hotwire Turbo, Stimulus, etc.                          |
| 24  | **Live Chat**                | LiveChat, Tawk.to, Crisp, Intercom, Zendesk, Freshchat, Tidio, Olark, Drift, etc.                              |
| 25  | **Load Balancers**           | AWS ELB/CLB, Cloudflare Load Balancing, Azure Application Gateway, HAProxy, Nginx, Envoy, F5 BIG-IP, etc.      |
| 26  | **Marketing Automation**     | HubSpot, Mailchimp, Klaviyo, Marketo, ActiveCampaign, Braze, Customer.io, etc.                                 |
| 27  | **Miscellaneous**            | Spring Boot, ASP.NET Core, Blazor, Ruby on Rails, Laravel, Express, Discourse, PWA, Emscripten, etc.           |
| 28  | **Mobile Frameworks**        | Ionic, Capacitor, Apache Cordova, Flutter Web, React Native Web, Expo, Framework7, Quasar, Onsen UI, etc.      |
| 29  | **Operating Systems**        | Ubuntu, Debian, Alpine Linux, CentOS, Red Hat, Windows Server, FreeBSD, Amazon Linux, etc.                     |
| 30  | **PaaS**                     | Vercel, Netlify, Cloudflare Pages, Heroku, Render, Railway, Fly.io, DigitalOcean App Platform, etc.            |
| 31  | **Page Builders**            | Elementor, Divi, Webflow, Wix Studio, Gutenberg, WPBakery, Framer, Oxygen, etc.                                |
| 32  | **Payment Processors**       | Stripe, PayPal, Adyen, Braintree, Paddle, Lemon Squeezy, Klarna, Square, Razorpay, Paystack, etc.              |
| 33  | **Performance**              | Cloudflare Rocket Loader, LiteSpeed Cache, WP Rocket, Partytown, Quicklink, HTTP/3, etc.                       |
| 34  | **Personalization**          | Dynamic Yield, Adobe Target, Monetate, Evergage, Nosto, Qubit, Algolia Recommend, Mutiny, Uniform, etc.        |
| 35  | **Primary Colors**           | CIELAB-clustered palette in `HEX` / `RGB` / `HSL` with role labels and one-click copy                          |
| 36  | **Primary Fonts**            | Active font family, weights, and source (`Google Fonts`, `Adobe Fonts`, self-hosted, system)                   |
| 37  | **Programming Languages**    | PHP, Python, Ruby, Java, C#/.NET, C++, Node.js, Go, Rust, Elixir, etc.                                         |
| 38  | **Reverse Proxies**          | Nginx, HAProxy, Traefik, Varnish, Envoy, Kong, Squid, AWS ELB, etc.                                            |
| 39  | **RUM**                      | Datadog RUM, New Relic Browser, Dynatrace RUM, Sentry Replay, SpeedCurve, Cloudflare Web Analytics, etc.       |
| 40  | **Search Engines**           | Algolia, Algolia DocSearch, Elasticsearch, Meilisearch, Typesense, Coveo, Swiftype, Pagefind, Fuse.js, etc.    |
| 41  | **Security**                 | Cloudflare Turnstile, reCAPTCHA, hCaptcha, HSTS, Content Security Policy, DataDome, Auth0, Clerk, etc.         |
| 42  | **Static Site Generators**   | Hugo, Eleventy, Jekyll, Gatsby, Docusaurus, Astro, VitePress, MkDocs, Hexo, Pelican, Bridgetown, etc.          |
| 43  | **Surveys**                  | Qualtrics, SurveyMonkey, Medallia, Delighted, Survicate, Sprig, Formbricks, Hotjar, Typeform, etc.             |
| 44  | **Tag Managers**             | Google Tag Manager, Adobe Launch, Tealium iQ, Segment, Matomo Tag Manager, etc.                                |
| 45  | **UI Frameworks**            | Tailwind CSS (v3 & v4), Bootstrap, Material UI, Bulma, Ant Design, Chakra UI, Radix UI, shadcn/ui, etc.        |
| 46  | **Video Players**            | Video.js, Plyr, HLS.js, Dash.js, JW Player, Vimeo, YouTube Embed, Wistia, Mux Player, Brightcove, Loom, etc.   |
| 47  | **Web Frameworks**           | Laravel, Django, Flask, FastAPI, Rails, Express, NestJS, Fastify, Hono, Phoenix, Spring Boot, ASP.NET, etc.    |
| 48  | **Web Servers**              | Nginx, Apache, LiteSpeed, Caddy, IIS, Tomcat, Jetty, Gunicorn, Uvicorn, Puma, Cowboy, Tornado, Kestrel, etc.   |
| 49  | **WordPress Plugins**        | Yoast SEO, WooCommerce, Elementor, Contact Form 7, Rank Math, WP Rocket, etc.                                  |

---

## 🌐 Install in All Browsers

You can install Stackspecula either from a **GitHub Release `.zip` package** (fastest for testing) or by **building from source**.

### Option A: Install from GitHub Releases (Recommended for Testing)

1. Go to the [Stackspecula Releases](https://github.com/Ibrahist/Stackspecula/releases) page.
2. Download the latest archive for your browser:

   | Browser             | Release Archive                   | Target Folder          |
   | :------------------ | :-------------------------------- | :--------------------- |
   | **Chrome / Brave**  | `stackspecula-chrome-v1.0.0.zip`  | `stackspecula-chrome`  |
   | **Microsoft Edge**  | `stackspecula-edge-v1.0.0.zip`    | `stackspecula-edge`    |
   | **Mozilla Firefox** | `stackspecula-firefox-v1.0.0.zip` | `stackspecula-firefox` |

3. Extract the downloaded `.zip` into a permanent folder on your computer (for example, `C:\Extensions\stackspecula-chrome\` or `~/extensions/stackspecula-chrome/`).
4. Load the extracted folder using the browser-specific steps below.

---

### Option B: Build from Source

Prerequisites: **Node.js >= 22** and **pnpm >= 10**.

```bash
git clone https://github.com/Ibrahist/Stackspecula.git
cd Stackspecula
pnpm install
pnpm build:all
```

This generates unpacked extension folders under `dist/`:

- `dist/chrome` (for Google Chrome & Brave)
- `dist/edge` (for Microsoft Edge)
- `dist/firefox` (for Mozilla Firefox)

---

### Browser-by-Browser Loading Guide

#### 1. Google Chrome

1. Open `chrome://extensions` in the address bar.
2. Toggle **Developer mode** ON (top-right corner).
3. Click **Load unpacked**.
4. Select the extracted `stackspecula-chrome` folder (or `dist/chrome` if built from source).
5. Pin **Stackspecula** from the Extensions toolbar puzzle icon, visit any website (`https://...`), and watch the badge count update automatically — click the icon anytime to inspect the full stack.

#### 2. Brave Browser

Brave uses the Chromium extension engine and runs the Chrome build natively.

1. Open `brave://extensions` in the address bar.
2. Toggle **Developer mode** ON (top-right corner).
3. Click **Load unpacked**.
4. Select the extracted `stackspecula-chrome` folder (or `dist/chrome`).
5. Pin **Stackspecula** in Brave's toolbar, open any webpage, and click the icon to inspect its detected categories, fonts, and colors.

#### 3. Microsoft Edge

1. Open `edge://extensions` in the address bar.
2. Toggle **Developer mode** ON (left sidebar or top toggle).
3. Click **Load unpacked**.
4. Select the extracted `stackspecula-edge` folder (or `dist/edge`).
5. Pin **Stackspecula** to the Edge toolbar — it scans automatically as you browse and displays the full breakdown on click.

#### 4. Mozilla Firefox

1. Open `about:debugging#/runtime/this-firefox` in the address bar.
2. Click **Load Temporary Add-on...**.
3. Open the extracted `stackspecula-firefox` folder (or `dist/firefox`) and select **`manifest.json`**.
4. Pin **Stackspecula** from Firefox's Extensions toolbar icon and open any HTTP/HTTPS website.

> [!NOTE]
> Temporary add-ons remain active until Firefox restarts. For persistent installation across restarts, use a signed `.xpi` from Firefox Add-ons (AMO) or Firefox Developer Edition / Nightly with `xpinstall.signatures.required` disabled.

---

### Verify Installation

1. Visit any public HTTP/HTTPS site (for example, `https://nuxt.com`, `https://wordpress.org`, or `https://tailwindcss.com`).
2. Confirm the pinned **Stackspecula** toolbar icon automatically updates with the detected technology count badge without clicking.
3. Click the **Stackspecula** toolbar icon and confirm:
   - The popup opens directly to the detected categories view with **Tech Stack** first, followed alphabetically (**A–Z**), with colored **React Icons** on every category and item.
   - **Primary Fonts** and **Primary Colors** swatches populate (click any swatch to copy its `HEX` / `RGB` / `HSL` value).
   - Clicking the **Moon / Sun** button switches cleanly between **Light** and **Dark** themes.
   - Clicking **On for this site** toggles Stackspecula off/on for the current hostname.

> [!IMPORTANT]
> **Internal pages note:** Browsers block extensions from injecting scripts into `chrome://`, `brave://`, `edge://`, `about:`, or extension store pages (`chromewebstore.google.com`, `addons.mozilla.org`). Test on normal `http://` or `https://` pages.

---

## 🏗️ Architecture & Build Pipeline Choice

To satisfy both **Nuxt 3 (`ssr: false`, `nuxt generate`)** for the extension UI and **Manifest V3** requirements across Chromium and Firefox in one command, Stackspecula uses a **dual-stage Nuxt 3 + Vite build** (`apps/extension/scripts/build-extension.mjs`):

| Approach                                           | Pros                                                                                                                                                                                                                                      | Cons / Trade-offs                                                                                                      |  Decision  |
| :------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- | :--------: |
| **WXT**                                            | Great DX & HMR for extension scripts                                                                                                                                                                                                      | Adds another abstraction over Vite; Nuxt 3 static generation + strict inline-script stripping still needs custom hooks | Not chosen |
| **`vite-plugin-web-extension`**                    | Single Vite config for standard HTML pages                                                                                                                                                                                                | Assumes Vite owns HTML entrypoints directly, fighting `nuxt generate` + Nitro static output                            | Not chosen |
| **Nuxt 3 (`nuxt generate`) + Vite (`vite.build`)** | Full Nuxt 3 + Pinia + VueUse + Tailwind UI; deterministic IIFE bundles for MV3 `background`, `content`, and `injected`; automatic MV3 inline-script externalization and relative-path normalization; single `pnpm build:<target>` command | Slightly custom build script                                                                                           | **Chosen** |

---

## 🔐 Permissions Rationale

Stackspecula requests only the permissions required for automatic local inspection:

| Permission                                        | Purpose                                                                                                                                                                           |
| :------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeTab`                                       | Provides active tab context when you interact with the popup or trigger a manual re-scan.                                                                                         |
| `scripting`                                       | Injects the lightweight content script (`16.8 KB`) and main-world probe (`1.4 KB`) to inspect DOM, CSS variables, loaded resources, fonts, colors, and JS globals locally.        |
| `storage`                                         | Stores UI theme, ignored hosts, enabled categories, and custom fingerprints (`browser.storage.local`) plus ephemeral per-tab scan buffers (`browser.storage.session`).            |
| `webRequest`                                      | Passively observes HTTP response headers and cookie names only (cookie values are discarded) locally to identify servers, CDNs, PaaS platforms, security headers, and runtimes.   |
| `host_permissions: ["http://*/*", "https://*/*"]` | Enables automatic background scanning and live pinned badge updates on standard HTTP/HTTPS web pages without requiring a click first. Internal browser schemes are never touched. |

---

## 📁 Monorepo Layout

```text
apps/extension/        # Nuxt 3 UI, 408 bundled React Icons, MV3 background/content/injected scripts & builder
packages/detector/     # Standalone framework-agnostic TypeScript detection engine
packages/fingerprints/ # Versioned JSON fingerprint database & schema (49 categories · 817 technologies)
docs/                  # Design tokens, build docs, and extension feature screenshots
scripts/               # Local CI, privacy, bundle budget, and manifest verification scripts
```

---

## 🛠️ Development & Verification Commands

```bash
# Install dependencies
pnpm install

# Start Nuxt UI web preview (http://localhost:3000)
pnpm dev

# Build extension packages
pnpm build:chrome
pnpm build:firefox
pnpm build:edge
pnpm build:all

# Package zipped builds into dist/zips/
pnpm zip

# Quality & verification
pnpm validate:fingerprints
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm check:manifest
pnpm check:privacy
pnpm check:budget
pnpm ci:local
```

---

## ❓ FAQ

**Does Stackspecula send visited URLs anywhere?**  
No. All detection runs locally in your browser with zero external telemetry or remote assets (if you opt in to deep probes in Settings, Stackspecula only requests `/robots.txt` and `/wp-json` from the visited site itself with `credentials: 'omit'`). See [PRIVACY.md](PRIVACY.md).

**Does the Chrome build work in Brave?**  
Yes. Brave is Chromium-based and loads both the `dist/chrome` unpacked directory and Chrome Web Store packages natively.

**Want to contribute or donate?**  
Visit **[github.com/Ibrahist](https://github.com/Ibrahist)** or open a pull request / issue in this repository! See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 📄 License

- Code: [MIT License](LICENSE)
- Bundled Fonts & Icons: SIL Open Font License 1.1 / MIT (see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md))
