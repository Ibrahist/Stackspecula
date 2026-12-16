# Changelog

All notable changes to **Stackspecula** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-15

### Added

- **9 new detection categories (37 categories, 618 built-in signatures):** Added **Payment Processors**, **RUM**, **Customer Data Platform**, **Operating Systems**, **Feature Management**, **Static Site Generators**, **Issue Trackers**, **Authentication** (`Okta`, `Amazon Cognito`, `Microsoft Entra ID`, `Keycloak`, `Supabase Auth`, `FusionAuth`, `Stytch`, `WorkOS`, `Descope`, `Magic.link`, `SuperTokens`, `Frontegg`, `Kinde`, `OneLogin`, `Ping Identity`, `Google Sign-In`, `Sign in with Apple`, `NextAuth.js`, plus cross-tagged `Auth0` and `Clerk`), and **Video Players** (`Video.js`, `Plyr`, `HLS.js`, `Dash.js`, `JW Player`, `Vimeo Player`, `YouTube Embed`, `Wistia`, `Mux Player`, `Brightcove`, `Kaltura`, `Bitmovin Player`, `Shaka Player`, `Clappr`, `Flowplayer`, `Cloudflare Stream`, `Vidyard`, `Loom Embed`).
- **Extension popup controls & clean cards:** Added **Dark / Light theme toggle**, per-site **On/Off for this site** switch, bottom **"You want to contribute/donate?"** GitHub link, removed percentage readouts and local-analysis notice from detected categories, and ordered detected categories with **Tech Stack** first followed alphabetically (A–Z).
- **Automatic background scanning & pinned badge counts:** Enabled HTTP/HTTPS `host_permissions` (`http://*/*`, `https://*/*`) and automatic background scanning on `tabs.onUpdated`, `tabs.onActivated`, `runtime.onInstalled`, and `runtime.onStartup` across Chrome, Brave, Edge, and Firefox so the detected technology count appears on the pinned toolbar icon without clicking.
- **362 self-hosted React Icons across the extension popup:** Applied unique colored React Icon badges to all 37 detected category headers, detected technologies, detected fonts, and color palette controls inside the extension popup and options page.
- **Higher real-world detection accuracy:** Added prefix-header matching in `@stackspecula/detector` (fixing 19 trailing-`-` header signatures), hostname URL matching (fixing 26 subdomain URL rules across paths), local Performance Resource Timing + `iframe[src]` + `link[href]` signal collection in `content.ts`, head+tail HTML sampling, expanded `:root` CSS variable sampling, and tightened PaaS, Cookie Compliance, Security, UI Frameworks, and Analytics fingerprints.
- **Java, C#, C++, and Ruby framework signatures:** Added built-in detection rules for Spring Boot, Spring Framework, Jakarta EE, Quarkus, Micronaut, Apache Struts, Vaadin, Play Framework, Grails, Apache Tomcat, Eclipse Jetty, WildFly, ASP.NET Core, Blazor, Umbraco, Orchard Core, ServiceStack, Drogon, Crow, Wt, CppCMS, Pistache, Emscripten, Ruby on Rails, Sinatra, Hanami, Padrino, Roda, Grape, Hotwire Turbo, Stimulus, Bridgetown, Middleman, Spree Commerce, and Discourse.

### Fixed

- **Extension-only popup routing & layout:** Fixed Nuxt `hashMode` startup routing in `app.vue` so the browser extension always opens directly into the dedicated `760px` detected-categories scanner popup (never rendering the marketing webpage, website navbar, or website footer inside the extension) and de-bloated `content.js` to `16.0 KB`.

## [0.1.1] - 2026-12-07

### Fixed

- **Confidence percentages:** Compute graded confidence percentages from matched signal strength, version extraction, multi-signal corroboration, and implied-technology discounts instead of reporting `100%` for every detected technology.
- **Custom fingerprints (`js`, `dom`, `implies`, `excludes`):** Forward custom JS global paths, DOM selectors, and DOM attribute/property rules from the background worker to the content script; validate and preserve `dom`, `implies`, and `excludes` during JSON import; reject entries without detection rules.
- **Service worker persistence & MV3 `webRequest`:** Persist per-tab network buffers and scan results in `storage.session` (with in-memory fallback and cleanup on tab close or permission revoke), and register `webRequest` listeners synchronously at top level so sleeping MV3 workers wake and capture initial response headers.
- **Modern CSS colors:** Support CSS Color 4 functions (`oklch()`, `oklab()`, `lab()`, `lch()`, and `color()`) in palette extraction and `:root` custom property sampling.
- **Fingerprint accuracy & deep probes:** Remove standalone `PHPSESSID` from Magento (fixing false positives on PHP sites) while matching empty cookie/header existence patterns; cache opt-in deep-probe results per origin during the 5-minute cooldown; replace the broad `shopify-probe` check with Shopify's specific `robots.txt` header.
- **Options, i18n, and Firefox compatibility:** Normalize ignore-list entries to bare hostnames (stripping schemes, credentials, ports, paths, queries, `*.`, and leading `www.`); localize popup status messages and loading labels in English and Swahili; serialize settings patches before `runtime.sendMessage` so Firefox structured cloning succeeds with Vue reactive proxies.
- **Manifest, packaging, and exports:** Update Firefox manifest `strict_min_version` to `140.0` (`142.0` on Android) with `data_collection_permissions: { required: ["none"] }`; remove unused Nuxt `200.html`/`404.html` files from extension builds; ignore `dist` symlinks in `.gitignore`; escape CSV formula prefixes (`=`, `+`, `-`, `@`) and Markdown table pipes (`|`) in exports.

## [0.1.0] - 2026-12-03 (First Release)

### Added

- Cross-browser Manifest V3 extension packages for **Chrome**, **Brave** (Chromium), **Edge**, and **Firefox** (`background.service_worker` on Chromium; `background.scripts` + `browser_specific_settings.gecko` on Firefox).
- Standalone TypeScript detection engine (`@stackspecula/detector`) supporting HTTP headers, cookies, `<meta>` tags, script/stylesheet/XHR URLs, HTML, CSS rules/variables, DOM selectors, main-world JS globals (`window.postMessage`), regex version extraction, confidence aggregation, `implies`, and `excludes`.
- Versioned JSON fingerprint database (`@stackspecula/fingerprints`) with **434 built-in technologies across 28 detection categories** (`Tech Stack`, `Primary Fonts`, `Primary Colors`, `UI Frameworks`, `Analytics`, `CMS`, `Ecommerce`, `Web Servers`, `Reverse Proxies`, `Blogs`, `Page Builders`, `Font Scripts`, `Performance`, `WordPress Plugins`, `Tag Managers`, `Databases`, `PaaS`, `Hosting`, `Security`, `Cookie Compliance`, `CDN`, `Marketing Automation`, `Live Chat`, `Advertising`, `JavaScript Frameworks`, `JavaScript Libraries`, `Programming Languages`, and `Miscellaneous`), Draft-07 JSON Schema validation, and a license-gated community importer.
- Weighted font provenance analyzer (`Google Fonts`, `Adobe Fonts`, `self-hosted`, `system`) and CIELAB ($\Delta E_{76}$) primary color clustering with click-to-copy HEX/RGB/HSL swatches.
- Tight two-column CSS Masonry (`columns-2`) popup displaying all detected categories immediately without click-to-expand, self-hosted `bootstrap-icons` WOFF2 glyph font (`0` network calls), English/Swahili (`en`/`sw`) localization, interactive `/about` overview, and `/options` settings.
- Permission-gated `webRequest` observer (`permissions.contains` + `onAdded` / `onRemoved` for optional `<all_urls>` access), on-demand `activeTab` script injection, SPA route-change detection, toolbar badge counter, and opt-in rate-limited same-origin probes (`/robots.txt`, `/wp-json`).
- Non-underscore asset/chunk prefixes (`assets/`, `c-`, `e-`, `a-`) for full Chromium MV3 compatibility and automated CI checks enforcing ESLint, Prettier, `vue-tsc`, Vitest, fingerprint validation, `web-ext lint`, bundle budgets, and zero-network privacy guarantees.

[0.2.0]: https://github.com/Ibrahist/Stackspecula/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/Ibrahist/Stackspecula/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Ibrahist/Stackspecula/releases/tag/v0.1.0
