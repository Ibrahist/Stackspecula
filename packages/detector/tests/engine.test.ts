// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest'
import { detectTechnologies } from '../src/index.js'
import type { TechnologyFingerprint } from '@stackspecula/fingerprints'

describe('Detection engine', () => {
  it('detects WooCommerce + WordPress + PHP via HTML, meta, scripts, and transitive implies', () => {
    const result = detectTechnologies({
      url: 'https://shop.example.com/',
      title: 'Example Shop',
      meta: {
        generator: ['WordPress 6.7.2', 'WooCommerce 9.4.1'],
      },
      html: '<link rel="stylesheet" href="/wp-content/plugins/woocommerce/assets/css/style.css">',
      scripts: ['https://shop.example.com/wp-includes/js/jquery/jquery.min.js'],
      cookies: {
        wordpress_logged_in_abc: '1',
      },
    })

    const names = result.technologies.map((t) => t.name)
    expect(names).toContain('WooCommerce')
    expect(names).toContain('WordPress')
    expect(names).toContain('PHP')

    const wp = result.technologies.find((t) => t.name === 'WordPress')
    expect(wp?.version).toBe('6.7.2')
    expect(wp?.confidence).toBe(100)
    expect(result.grouped.cms.some((t) => t.name === 'WooCommerce')).toBe(true)
    expect(result.grouped['programming-languages'].some((t) => t.name === 'PHP')).toBe(true)
  })

  it('detects Next.js, React, Node.js, Tailwind CSS, and Vercel Edge Network', () => {
    const result = detectTechnologies({
      url: 'https://app.example.com',
      headers: {
        server: 'Vercel',
        'x-powered-by': 'Next.js 15.1.0',
      },
      html: '<div id="__next"></div><script id="__NEXT_DATA__" type="application/json">{}</script>',
      scripts: ['https://app.example.com/_next/static/chunks/main.js'],
      css: ['*,:after,:before{--tw-border-spacing-x:0;--tw-ring-offset-shadow:0 0 #0000}'],
      js: {
        'next.version': '15.1.0',
        'React.version': '19.0.0',
      },
    })

    const next = result.technologies.find((t) => t.name === 'Next.js')
    const react = result.technologies.find((t) => t.name === 'React')
    expect(next?.version).toBe('15.1.0')
    expect(react?.version).toBe('19.0.0')
    expect(result.technologies.some((t) => t.name === 'Node.js')).toBe(true)
    expect(result.technologies.some((t) => t.name === 'Tailwind CSS')).toBe(true)
    expect(result.technologies.some((t) => t.name === 'Vercel Edge Network')).toBe(true)
  })

  it('detects Nuxt, Vue.js, Google Analytics, and Cloudflare', () => {
    const result = detectTechnologies({
      url: 'https://nuxt.example.com',
      headers: {
        server: 'cloudflare',
        'cf-ray': '8f123abc-FRA',
      },
      meta: {
        generator: 'Nuxt 3.16.0',
      },
      scripts: [
        'https://nuxt.example.com/_nuxt/entry.js',
        'https://www.googletagmanager.com/gtag/js?id=G-12345',
      ],
      cookies: {
        _ga: 'GA1.1.123.456',
      },
      js: {
        '__NUXT__.config': true,
        'Vue.version': '3.5.13',
      },
    })

    expect(result.technologies.find((t) => t.name === 'Nuxt')?.version).toBe('3.16.0')
    expect(result.technologies.find((t) => t.name === 'Vue.js')?.version).toBe('3.5.13')
    expect(result.technologies.some((t) => t.name === 'Google Analytics')).toBe(true)
    expect(result.technologies.some((t) => t.name === 'Cloudflare')).toBe(true)
  })

  it('extracts DOM attribute versions for Angular and detects Nginx', () => {
    const result = detectTechnologies({
      url: 'https://ng.example.com',
      headers: { server: 'nginx/1.26.2' },
      dom: [
        {
          selector: '[ng-version]',
          exists: true,
          attributes: { 'ng-version': '19.1.2' },
        },
      ],
    })

    expect(result.technologies.find((t) => t.name === 'Angular')?.version).toBe('19.1.2')
    expect(result.technologies.find((t) => t.name === 'Nginx')?.version).toBe('1.26.2')
  })

  it('supports excludes, cycle-safe implies, custom fingerprints, and category filtering', () => {
    const custom: TechnologyFingerprint[] = [
      {
        name: 'CustomFrameworkA',
        categories: ['javascript-frameworks'],
        website: 'https://a.example.com',
        icon: 'a.svg',
        html: ['data-custom-a'],
        implies: ['CustomFrameworkB'],
        excludes: ['LegacyLib'],
      },
      {
        name: 'CustomFrameworkB',
        categories: ['javascript-libraries'],
        website: 'https://b.example.com',
        icon: 'b.svg',
        implies: ['CustomFrameworkA'],
      },
      {
        name: 'LegacyLib',
        categories: ['javascript-libraries'],
        website: 'https://legacy.example.com',
        icon: 'legacy.svg',
        html: ['data-legacy'],
      },
    ]

    const res = detectTechnologies(
      {
        url: 'https://custom.example.com',
        html: '<div data-custom-a data-legacy></div>',
      },
      {
        fingerprints: custom,
        enabledCategories: ['javascript-frameworks', 'javascript-libraries'],
      },
    )

    const names = res.technologies.map((t) => t.name)
    expect(names).toContain('CustomFrameworkA')
    expect(names).toContain('CustomFrameworkB')
    expect(names).not.toContain('LegacyLib')
  })

  it('does not detect Magento from a standalone PHPSESSID cookie', () => {
    const phpOnly = detectTechnologies({
      url: 'https://php-app.example.com',
      cookies: { PHPSESSID: 'abc123' },
    })
    const phpOnlyNames = phpOnly.technologies.map((t) => t.name)
    expect(phpOnlyNames).toContain('PHP')
    expect(phpOnlyNames).not.toContain('Magento')

    const magento = detectTechnologies({
      url: 'https://store.example.com',
      cookies: { 'mage-cache-sessid': 'xyz789' },
    })
    expect(magento.technologies.map((t) => t.name)).toContain('Magento')
  })

  it('computes graded confidence percentages from actual matched signals instead of 100% for every detection', () => {
    const htmlOnly = detectTechnologies({
      url: 'https://example.com',
      html: '<div id="__nuxt"></div>',
    })
    const nuxtHtml = htmlOnly.technologies.find((t) => t.name === 'Nuxt')
    const nodeImplied = htmlOnly.technologies.find((t) => t.name === 'Node.js')
    expect(nuxtHtml?.confidence).toBeLessThan(70)
    expect(nuxtHtml?.confidence).toBeGreaterThanOrEqual(45)
    expect(nodeImplied?.confidence).toBeLessThan(nuxtHtml!.confidence)

    const multiSignal = detectTechnologies({
      url: 'https://example.com',
      meta: { generator: 'Nuxt 3.16.0' },
      html: '<div id="__nuxt"></div>',
      scripts: ['https://example.com/_nuxt/entry.js'],
      js: { '__NUXT__.config': true },
    })
    const nuxtFull = multiSignal.technologies.find((t) => t.name === 'Nuxt')
    expect(nuxtFull?.confidence).toBeGreaterThan(nuxtHtml!.confidence)
    expect(nuxtFull?.confidence).toBe(100)

    const serverNoVer = detectTechnologies({
      url: 'https://example.com',
      headers: { server: 'nginx' },
    })
    const serverWithVer = detectTechnologies({
      url: 'https://example.com',
      headers: { server: 'nginx/1.26.2' },
    })
    const nginxNoVer = serverNoVer.technologies.find((t) => t.name === 'Nginx')
    const nginxWithVer = serverWithVer.technologies.find((t) => t.name === 'Nginx')
    expect(nginxNoVer?.confidence).toBeLessThan(100)
    expect(nginxWithVer?.confidence).toBeGreaterThan(nginxNoVer!.confidence)
    expect(nginxWithVer?.confidence).toBeLessThan(100)

    // Explicit \;confidence: tags remain respected verbatim
    const explicit = detectTechnologies({
      url: 'https://example.com',
      cookies: { csrftoken: 'abc' },
    })
    expect(explicit.technologies.find((t) => t.name === 'Django')?.confidence).toBe(50)
  })

  it('does not report shadcn/ui for ordinary --primary or --radius CSS variables', () => {
    const ordinary = detectTechnologies({
      url: 'https://plain.example.com',
      css: [':root{--primary:#c00;--radius:0.5rem;--secondary:#00c}'],
    })
    expect(ordinary.grouped['ui-frameworks']).toEqual([])
    expect(ordinary.grouped['javascript-frameworks']).toEqual([])

    const shadcn = detectTechnologies({
      url: 'https://shadcn.example.com',
      css: [
        ':root{--background:0 0% 100%;--card-foreground:222 47% 11%;--primary:222 47% 11%;--primary-foreground:210 40% 98%;--muted-foreground:215 16% 47%;--radius:0.5rem}',
      ],
    })
    expect(shadcn.technologies.map((t) => t.name)).toContain('shadcn/ui')
  })

  it('does not report daisyUI for generic data-theme CSS selectors', () => {
    const ordinary = detectTechnologies({
      url: 'https://themed.example.com',
      css: ["[data-theme='dark']{color:#fff;background:#111}"],
    })
    expect(ordinary.grouped['ui-frameworks']).toEqual([])
    expect(ordinary.technologies).toEqual([])

    const daisy = detectTechnologies({
      url: 'https://daisy.example.com',
      css: [':root{--fallback-p:#491eff}'],
    })
    expect(daisy.technologies.map((t) => t.name)).toContain('daisyUI')
  })

  it('does not report Fontisto for unrelated .fi- flag icon classes', () => {
    const flagIcons = detectTechnologies({
      url: 'https://flags.example.com',
      css: ['.fi{display:inline-block}.fi-us{background-image:url(/flags/us.svg)}'],
    })
    expect(flagIcons.technologies.map((t) => t.name)).not.toContain('Fontisto')

    const fontisto = detectTechnologies({
      url: 'https://icons.example.com',
      css: ["@font-face{font-family:'fontisto';src:url('/fonts/fontisto.woff2')}"],
    })
    expect(fontisto.technologies.map((t) => t.name)).toContain('Fontisto')
  })

  it('detects Java, C#, and C++ web frameworks and resolves their implied languages', () => {
    const javaRes = detectTechnologies({
      url: 'https://spring.example.com',
      headers: { 'x-application-context': 'application:prod' },
    })
    const javaNames = javaRes.technologies.map((t) => t.name)
    expect(javaNames).toContain('Spring Boot')
    expect(javaNames).toContain('Java')

    const csharpRes = detectTechnologies({
      url: 'https://blazor.example.com',
      headers: { server: 'Kestrel' },
      scripts: ['https://blazor.example.com/_framework/blazor.webassembly.js'],
      js: { Blazor: true },
    })
    const csharpNames = csharpRes.technologies.map((t) => t.name)
    expect(csharpNames).toContain('Blazor')
    expect(csharpNames).toContain('ASP.NET Core')
    expect(csharpNames).toContain('C#')
    expect(csharpNames).toContain('.NET')

    const cppRes = detectTechnologies({
      url: 'https://drogon.example.com',
      headers: { server: 'Drogon/1.9.8' },
    })
    const cppNames = cppRes.technologies.map((t) => t.name)
    expect(cppNames).toContain('Drogon')
    expect(cppNames).toContain('C++')
    expect(cppRes.technologies.find((t) => t.name === 'Drogon')?.version).toBe('1.9.8')

    const rubyRes = detectTechnologies({
      url: 'https://sinatra.example.com',
      headers: { server: 'Sinatra/4.1.1' },
      html: '<turbo-frame id="feed"></turbo-frame>',
    })
    const rubyNames = rubyRes.technologies.map((t) => t.name)
    expect(rubyNames).toContain('Sinatra')
    expect(rubyNames).toContain('Ruby')
    expect(rubyNames).toContain('Hotwire Turbo')
    expect(rubyRes.technologies.find((t) => t.name === 'Sinatra')?.version).toBe('4.1.1')
  })

  it('detects Payment Processors, RUM, Customer Data Platform, and Operating Systems categories', () => {
    const res = detectTechnologies({
      url: 'https://store.example.com/checkout',
      headers: {
        server: 'Apache/2.4.58 (Ubuntu)',
      },
      scripts: [
        'https://checkoutshopper-live.adyen.com/checkoutshopper/sdk/5.50.0/adyen.js',
        'https://js-cdn.dynatrace.com/jstag/1234/ruxitagentjs.js',
        'https://jssdkcdns.mparticle.com/js/v2/abc/mparticle.js',
      ],
      js: {
        AdyenCheckout: true,
        dtrum: true,
        mParticle: true,
      },
    })

    expect(res.grouped['payment-processors'].map((t) => t.name)).toContain('Adyen')
    expect(res.grouped.rum.map((t) => t.name)).toContain('Dynatrace RUM')
    expect(res.grouped['customer-data-platform'].map((t) => t.name)).toContain('mParticle')
    expect(res.grouped['operating-systems'].map((t) => t.name)).toContain('Ubuntu')

    const docsRes = detectTechnologies({
      url: 'https://docs.example.com/',
      meta: { generator: ['Docusaurus v3.5.2'] },
      scripts: ['https://sdk.launchdarkly.com/sdk/ldclient.min.js'],
      js: { LDClient: true },
    })
    expect(docsRes.grouped['feature-management'].map((t) => t.name)).toContain('LaunchDarkly')
    expect(docsRes.grouped['static-site-generators'].map((t) => t.name)).toContain('Docusaurus')
    expect(docsRes.technologies.find((t) => t.name === 'Docusaurus')?.version).toBe('3.5.2')

    // Issue Trackers category
    const trackerRes = detectTechnologies({
      url: 'https://issues.example.com/',
      headers: { 'x-arequestid': '123x456' },
      scripts: ['https://notify.bugsnag.com/'],
      js: { JIRA: true, Bugsnag: true },
    })
    const trackers = trackerRes.grouped['issue-trackers'].map((t) => t.name)
    expect(trackers).toContain('Jira')
    expect(trackers).toContain('Bugsnag')

    // Authentication & Video Players categories
    const authVideoRes = detectTechnologies({
      url: 'https://media.example.com/',
      scripts: [
        'https://global.oktacdn.com/okta-signin-widget/7.0.0/js/okta-sign-in.min.js',
        'https://player.vimeo.com/api/player.js',
      ],
      js: { OktaSignIn: true, 'Vimeo.Player': true },
    })
    expect(authVideoRes.grouped.authentication.map((t) => t.name)).toContain('Okta')
    expect(authVideoRes.grouped['video-players'].map((t) => t.name)).toContain('Vimeo Player')
  })

  it('matches prefixed headers, hostname URL patterns with paths, and resource requests accurately', () => {
    // Prefix headers (x-railway-, x-sg-, x-goog-) + trailing-$ URL patterns on paths
    const hostingRes = detectTechnologies({
      url: 'https://stackspecula.netlify.app/docs/getting-started',
      headers: {
        'x-railway-edge': 'railway/us-west1',
        'x-sg-cdn': '1',
      },
      requests: [
        'https://www.google-analytics.com/g/collect?v=2',
        'https://o123.ingest.us.sentry.io/api/1/envelope/',
        'https://api.segment.io/v1/p',
      ],
    })
    expect(hostingRes.grouped.paas.map((t) => t.name)).toContain('Netlify')
    expect(hostingRes.grouped.paas.map((t) => t.name)).toContain('Railway')
    expect(hostingRes.grouped.hosting.map((t) => t.name)).toContain('SiteGround')
    expect(hostingRes.grouped.analytics.map((t) => t.name)).toContain('Google Analytics')
    expect(hostingRes.grouped['issue-trackers'].map((t) => t.name)).toContain('Sentry')
    expect(hostingRes.grouped['customer-data-platform'].map((t) => t.name)).toContain('Segment')

    // Generic __tcfapi must not falsely trigger Quantcast Choice
    const tcfOnly = detectTechnologies({
      url: 'https://news.example.com/',
      js: { __tcfapi: true },
    })
    expect(tcfOnly.grouped['cookie-compliance'].map((t) => t.name)).not.toContain(
      'Quantcast Choice',
    )

    // Bootstrap 5 utility classes must not falsely trigger Tailwind CSS
    const bootstrapOnly = detectTechnologies({
      url: 'https://bs5.example.com/',
      css: [':root{--bs-primary:#0d6efd;--bs-body-bg:#fff}'],
      html: '<div class="d-flex px-3 py-2 bg-light text-dark" data-bs-toggle="modal"></div>',
    })
    const uiNames = bootstrapOnly.grouped['ui-frameworks'].map((t) => t.name)
    expect(uiNames).toContain('Bootstrap')
    expect(uiNames).not.toContain('Tailwind CSS')
  })

  it('detects production React/Vue roots, stylesheet assets, HTTP/3 protocol, and prevents false positives', () => {
    const res = detectTechnologies({
      url: 'https://modern-app.example.com/',
      meta: { 'x-navigation-protocol': ['h3'] },
      stylesheets: [
        'https://cdn.jsdelivr.net/npm/bulma@1.0.2/css/bulma.min.css',
        'https://modern-app.example.com/wp-content/plugins/elementor/assets/css/frontend.min.css',
        'https://modern-app.example.com/wp-content/plugins/wordpress-seo/css/dist/yoast.css',
      ],
      js: {
        __REACT_FIBER__: true,
        __VUE_MOUNT__: true,
      },
      headers: {
        'x-powered-by': 'Django',
        via: '1.1 varnish',
      },
      cookies: {
        pf_session: '',
        'sb-proj-auth-token': '',
      },
      scripts: ['https://modern-app.example.com/p.js'],
    })

    const names = res.technologies.map((t) => t.name)
    expect(names).toContain('React')
    expect(names).toContain('Vue.js')
    expect(names).toContain('HTTP/3')
    expect(names).toContain('jsDelivr')
    expect(names).toContain('Bulma')
    expect(names).toContain('Elementor')
    expect(names).toContain('Yoast SEO')
    expect(names).toContain('Supabase Auth')
    expect(names).toContain('Varnish')

    // Anti-false-positive guarantees
    expect(names).not.toContain('Ping Identity')
    expect(names).not.toContain('Go')
    expect(names).not.toContain('Fastly')
    expect(names).not.toContain('Jitsu')

    // Search Engines, Web Frameworks, Caching, and Web Servers categories
    const infraRes = detectTechnologies({
      url: 'https://api.example.com/',
      headers: {
        server: 'TornadoServer/6.4',
        'x-powered-by': 'NestJS',
        'cf-cache-status': 'HIT',
      },
      scripts: ['https://cdn.jsdelivr.net/npm/@docsearch/js@3/dist/umd/index.js'],
      js: { docsearch: true },
    })
    expect(infraRes.grouped['search-engines'].map((t) => t.name)).toContain('Algolia DocSearch')
    expect(infraRes.grouped['web-frameworks'].map((t) => t.name)).toContain('NestJS')
    expect(infraRes.grouped['web-servers'].map((t) => t.name)).toContain('Tornado')
    expect(infraRes.grouped.caching.map((t) => t.name)).toContain('Cloudflare Cache')

    // Newly added categories: development, personalization, ab-testing, mobile-frameworks,
    // digital-asset-management, surveys, load-balancers, form-builders, iaas
    const extendedRes = detectTechnologies({
      url: 'https://platform.example.com/',
      headers: {
        'x-amz-request-id': 'abc123',
        'x-iplb-request-id': 'lb-987',
      },
      scripts: [
        'https://cdn.dynamicyield.com/api/123/api_dynamic.js',
        'https://cdn-4.convertexperiments.com/js/123.js',
        'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        'https://siteintercept.qualtrics.com/dxjsmodule/CoreModule.js',
        'https://embed.typeform.com/next/embed.js',
        'https://platform.example.com/flutter_bootstrap.js',
        'https://platform.example.com/swagger-ui-bundle.js',
      ],
      js: {
        'DY.API': true,
        'convert.data': true,
        cloudinary: true,
        'QSI.API': true,
        _flutter: true,
        SwaggerUIBundle: true,
      },
    })
    expect(extendedRes.grouped.development.map((t) => t.name)).toContain('Swagger UI')
    expect(extendedRes.grouped.personalization.map((t) => t.name)).toContain('Dynamic Yield')
    expect(extendedRes.grouped['ab-testing'].map((t) => t.name)).toContain('Convert')
    expect(extendedRes.grouped['mobile-frameworks'].map((t) => t.name)).toContain('Flutter Web')
    expect(extendedRes.grouped['digital-asset-management'].map((t) => t.name)).toContain(
      'Cloudinary',
    )
    expect(extendedRes.grouped.surveys.map((t) => t.name)).toContain('Qualtrics')
    expect(extendedRes.grouped['load-balancers'].map((t) => t.name)).toContain(
      'OVHcloud Load Balancer',
    )
    expect(extendedRes.grouped['form-builders'].map((t) => t.name)).toContain('Typeform')
    expect(extendedRes.grouped.iaas.map((t) => t.name)).toContain('Amazon Web Services')
  })
})
