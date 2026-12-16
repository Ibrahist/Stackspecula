# Changelog

All notable changes to **Stackspecula** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-16

### Added

- **Stackspecula identity & icon:** Rebranded the entire extension, workspace packages, documentation, and store assets to **Stackspecula** with the blue Code Sight icon (`16px`, `32px`, `48px`, `128px`, and SVG).
- **40 detection categories & 673 built-in signatures:** Full-stack profiling across Tech Stack, Advertising, Analytics, Authentication, Blogs, Caching, CDN, CMS, Cookie Compliance, Customer Data Platform, Databases, Ecommerce, Feature Management, Font Scripts, Hosting, Issue Trackers, JavaScript Frameworks, JavaScript Libraries, Live Chat, Marketing Automation, Miscellaneous (including Java, C#, C++, and Ruby ecosystems), Operating Systems, PaaS, Page Builders, Payment Processors, Performance, Primary Colors, Primary Fonts, Programming Languages, Reverse Proxies, RUM, Search Engines, Security, Static Site Generators, Tag Managers, UI Frameworks, Video Players, Web Frameworks, Web Servers, and WordPress Plugins.
- **Automatic background scanning & pinned badge counts:** Enabled HTTP/HTTPS `host_permissions` (`http://*/*`, `https://*/*`) and automatic background scanning on `tabs.onUpdated`, `tabs.onActivated`, `runtime.onInstalled`, and `runtime.onStartup` across Chrome, Brave, Edge, and Firefox so the detected technology count appears on the pinned toolbar icon without clicking.
- **Clean extension-only popup controls:** Dedicated `760px` two-column masonry popup ordered with **Tech Stack** first followed alphabetically (A–Z), **Dark / Light** theme switcher, per-site **On/Off for this site** toggle, live search, JSON/CSV/Markdown/Copy exports, **377 self-hosted React Icons**, percentage-free cards, and bottom **"You want to contribute/donate?"** GitHub link.
- **High-accuracy detection engine & collectors across all 40 categories:**
  - Production **React 18/19** (`__reactContainer$` / `__reactFiber$`) and **Vue 3** (`__vue_app__`) mount-root detection in the main-world probe.
  - Stylesheet URLs included alongside script and request URLs during resource matching, plus `img[src]`, `video`/`source`, `link[rel*="icon"]`, `form[action]`, mid-page inline `<script>` sampling, `document.body` CSS custom properties, Navigation Timing `nextHopProtocol` (HTTP/3), multi-element DOM rule inspection, and same-origin `xmlhttprequest` response headers & cookies.
  - Strengthened 204+ technology fingerprints across all 37 categories and tightened false-positive rules (`Fastly`, `Go`, `Elixir`, `Jitsu`, `Snowplow`, `Ping Identity`, `Quantcast Choice`, `Tailwind CSS` vs `Bootstrap 5`, `Fontisto`, `PlanetScale`).

[1.0.0]: https://github.com/Ibrahist/Stackspecula/releases/tag/v1.0.0
