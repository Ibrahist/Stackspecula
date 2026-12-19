// SPDX-License-Identifier: MIT
import { CATEGORY_FINGERPRINT_FILES, FINGERPRINT_CATEGORIES } from '@revert247/fingerprints'
import { describe, expect, it } from 'vitest'
import {
  getCategoryIconClass,
  getCategoryReactIcon,
  getTechnologyReactIcon,
} from '../src/utils/icons.js'
import { REACT_ICONS } from '../src/utils/reactIconsData.js'

describe('React Icons mapping', () => {
  it('provides a valid react-icons definition for all 51 detection categories', () => {
    expect(FINGERPRINT_CATEGORIES.length).toBe(51)
    for (const cat of FINGERPRINT_CATEGORIES) {
      const iconName = getCategoryReactIcon(cat)
      const def = REACT_ICONS[iconName]
      expect(def, `Missing REACT_ICONS entry for ${iconName}`).toBeDefined()
      expect(def.children.length).toBeGreaterThan(0)
      expect(getCategoryIconClass(cat)).toMatch(/^bi-[a-z0-9-]+$/)
    }
  })

  it('maps programming languages, tech stacks, frameworks, and brands to authentic react-icons SVGs', () => {
    expect(getTechnologyReactIcon('PHP', ['programming-languages']).icon).toBe('SiPhp')
    expect(getTechnologyReactIcon('Python', ['programming-languages']).icon).toBe('SiPython')
    expect(getTechnologyReactIcon('Ruby', ['programming-languages']).icon).toBe('SiRuby')
    expect(getTechnologyReactIcon('Ruby on Rails', ['miscellaneous']).icon).toBe('SiRubyonrails')
    expect(getTechnologyReactIcon('Sinatra', ['miscellaneous']).icon).toBe('SiRubysinatra')
    expect(getTechnologyReactIcon('Hotwire Turbo', ['miscellaneous']).icon).toBe('SiHotwire')
    expect(getTechnologyReactIcon('Stimulus', ['miscellaneous']).icon).toBe('SiStimulus')
    expect(getTechnologyReactIcon('Java', ['programming-languages']).icon).toBe('FaJava')
    expect(getTechnologyReactIcon('C#', ['programming-languages']).icon).toBe('SiSharp')
    expect(getTechnologyReactIcon('C++', ['programming-languages']).icon).toBe('SiCplusplus')
    expect(getTechnologyReactIcon('Spring Boot', ['miscellaneous']).icon).toBe('SiSpringboot')
    expect(getTechnologyReactIcon('Quarkus', ['miscellaneous']).icon).toBe('SiQuarkus')
    expect(getTechnologyReactIcon('Blazor', ['miscellaneous']).icon).toBe('SiBlazor')
    expect(getTechnologyReactIcon('Drogon', ['miscellaneous']).icon).toBe('SiCplusplus')
    expect(getTechnologyReactIcon('.NET', ['programming-languages']).icon).toBe('SiDotnet')
    expect(getTechnologyReactIcon('Node.js', ['programming-languages']).icon).toBe('SiNodedotjs')
    expect(getTechnologyReactIcon('Go', ['programming-languages']).icon).toBe('SiGo')
    expect(getTechnologyReactIcon('Rust', ['programming-languages']).icon).toBe('SiRust')
    expect(getTechnologyReactIcon('TypeScript', ['programming-languages']).icon).toBe(
      'SiTypescript',
    )
    expect(getTechnologyReactIcon('JAMstack', ['tech-stack']).icon).toBe('SiJamstack')
    expect(getTechnologyReactIcon('Next.js App Router', ['tech-stack']).icon).toBe('SiNextdotjs')
    expect(getTechnologyReactIcon('Nuxt Universal', ['tech-stack']).icon).toBe('SiNuxt')
    expect(getTechnologyReactIcon('Laravel Stack', ['tech-stack']).icon).toBe('SiLaravel')
    expect(getTechnologyReactIcon('React', ['javascript-frameworks']).icon).toBe('SiReact')
    expect(getTechnologyReactIcon('Vue.js', ['javascript-frameworks']).icon).toBe('SiVuedotjs')
    expect(getTechnologyReactIcon('Tailwind CSS', ['ui-frameworks']).icon).toBe('SiTailwindcss')
    expect(getTechnologyReactIcon('WordPress', ['cms']).icon).toBe('SiWordpress')
    expect(getTechnologyReactIcon('Shopify', ['ecommerce']).icon).toBe('SiShopify')
    expect(getTechnologyReactIcon('Stripe', ['miscellaneous', 'payment-processors']).icon).toBe(
      'SiStripe',
    )
    expect(getTechnologyReactIcon('Adyen', ['payment-processors']).icon).toBe('SiAdyen')
    expect(getTechnologyReactIcon('Grafana Faro', ['rum']).icon).toBe('SiGrafana')
    expect(getTechnologyReactIcon('Dynatrace RUM', ['rum']).icon).toBe('SiDynatrace')
    expect(getTechnologyReactIcon('Salesforce Data Cloud', ['customer-data-platform']).icon).toBe(
      'FaSalesforce',
    )
    expect(getTechnologyReactIcon('mParticle', ['customer-data-platform']).icon).toBe('LuUsers')
    expect(getTechnologyReactIcon('Ubuntu', ['operating-systems']).icon).toBe('SiUbuntu')
    expect(getTechnologyReactIcon('Windows Server', ['operating-systems']).icon).toBe('FaWindows')
    expect(getTechnologyReactIcon('Cloudways', ['paas']).icon).toBe('SiCloudways')
    expect(getTechnologyReactIcon('OneTrust', ['security', 'cookie-compliance']).icon).toBe(
      'LuCookie',
    )
    expect(getTechnologyReactIcon('Google Fonts', ['font-scripts']).icon).toBe('SiGooglefonts')
    expect(getTechnologyReactIcon('Meta Pixel', ['analytics']).icon).toBe('SiMeta')
    expect(getTechnologyReactIcon('Contentful', ['cms']).icon).toBe('SiContentful')
    expect(getTechnologyReactIcon('Yoast SEO', ['wordpress-plugins']).icon).toBe('SiYoast')
    expect(getTechnologyReactIcon('jsDelivr', ['cdn']).icon).toBe('SiJsdelivr')
    expect(getTechnologyReactIcon('Algolia', ['databases']).icon).toBe('SiAlgolia')
    expect(getTechnologyReactIcon('Font Awesome', ['primary-fonts']).icon).toBe('SiFontawesome')
    expect(getTechnologyReactIcon('LaunchDarkly', ['feature-management']).icon).toBe('LuFlag')
    expect(
      getTechnologyReactIcon('CloudBees Feature Management', ['feature-management']).icon,
    ).toBe('SiCloudbees')
    expect(getTechnologyReactIcon('Docusaurus', ['static-site-generators']).icon).toBe(
      'SiDocusaurus',
    )
    expect(getTechnologyReactIcon('VitePress', ['static-site-generators']).icon).toBe('SiVitepress')
    expect(getTechnologyReactIcon('GitBook', ['static-site-generators']).icon).toBe('SiGitbook')
    expect(getTechnologyReactIcon('Mintlify', ['static-site-generators']).icon).toBe('SiMintlify')
    expect(getTechnologyReactIcon('Jira', ['issue-trackers']).icon).toBe('SiJira')
    expect(getTechnologyReactIcon('Linear', ['issue-trackers']).icon).toBe('SiLinear')
    expect(getTechnologyReactIcon('Rollbar', ['issue-trackers']).icon).toBe('SiRollbar')
    expect(getTechnologyReactIcon('Bugsnag', ['issue-trackers']).icon).toBe('LuBug')
    expect(getTechnologyReactIcon('Okta', ['authentication']).icon).toBe('SiOkta')
    expect(getTechnologyReactIcon('Keycloak', ['authentication']).icon).toBe('SiKeycloak')
    expect(getTechnologyReactIcon('YouTube Embed', ['video-players']).icon).toBe('SiYoutube')
    expect(getTechnologyReactIcon('Vimeo Player', ['video-players']).icon).toBe('SiVimeo')
    expect(getTechnologyReactIcon('Video.js', ['video-players']).icon).toBe('LuCirclePlay')
    expect(getTechnologyReactIcon('Meilisearch', ['search-engines']).icon).toBe('SiMeilisearch')
    expect(getTechnologyReactIcon('Elasticsearch', ['search-engines']).icon).toBe('SiElasticsearch')
    expect(getTechnologyReactIcon('FastAPI', ['web-frameworks']).icon).toBe('SiFastapi')
    expect(getTechnologyReactIcon('NestJS', ['web-frameworks']).icon).toBe('SiNestjs')
    expect(getTechnologyReactIcon('Cloudflare Cache', ['caching']).icon).toBe('SiCloudflare')
    expect(getTechnologyReactIcon('Supabase', ['databases']).icon).toBe('SiSupabase')
    expect(getTechnologyReactIcon('Vercel', ['paas']).icon).toBe('SiVercel')
    expect(getTechnologyReactIcon('Storybook', ['development']).icon).toBe('SiStorybook')
    expect(getTechnologyReactIcon('Ionic', ['mobile-frameworks']).icon).toBe('SiIonic')
    expect(getTechnologyReactIcon('Cloudinary', ['digital-asset-management']).icon).toBe(
      'SiCloudinary',
    )
    expect(getTechnologyReactIcon('Typeform', ['form-builders']).icon).toBe('SiTypeform')
    expect(getTechnologyReactIcon('SurveyMonkey', ['surveys']).icon).toBe('SiSurveymonkey')
    expect(getTechnologyReactIcon('Amazon Web Services', ['iaas']).icon).toBe('FaAws')
    expect(getTechnologyReactIcon('Google Maps', ['maps']).icon).toBe('SiGooglemaps')
    expect(getTechnologyReactIcon('Leaflet', ['maps']).icon).toBe('SiLeaflet')
    expect(getTechnologyReactIcon('MaxMind', ['geolocation']).icon).toBe('LuLocateFixed')
    expect(getTechnologyReactIcon('UnknownCustomHost', ['hosting']).icon).toBe('LuHardDrive')
    expect(getTechnologyReactIcon('UnknownCustomTool', ['cdn']).icon).toBe('LuGlobe')
  })

  it('resolves every technology across all 51 fingerprint files to a valid non-empty SVG', () => {
    for (const file of CATEGORY_FINGERPRINT_FILES) {
      for (const tech of file.technologies) {
        const spec = getTechnologyReactIcon(tech.name, tech.categories)
        const def = REACT_ICONS[spec.icon]
        expect(def, `Missing REACT_ICONS definition for ${spec.icon} (${tech.name})`).toBeDefined()
        expect(def.children.length).toBeGreaterThan(0)
      }
    }
  })
})
