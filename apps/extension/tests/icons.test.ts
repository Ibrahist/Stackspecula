// SPDX-License-Identifier: MIT
import { CATEGORY_FINGERPRINT_FILES, FINGERPRINT_CATEGORIES } from '@webnaxx/fingerprints'
import { describe, expect, it } from 'vitest'
import {
  getCategoryIconClass,
  getCategoryReactIcon,
  getTechnologyReactIcon,
} from '../src/utils/icons.js'
import { REACT_ICONS } from '../src/utils/reactIconsData.js'

describe('React Icons mapping', () => {
  it('provides a valid react-icons definition for all 28 detection categories', () => {
    expect(FINGERPRINT_CATEGORIES.length).toBe(28)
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
    expect(getTechnologyReactIcon('Java', ['programming-languages']).icon).toBe('FaJava')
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
    expect(getTechnologyReactIcon('Stripe', ['miscellaneous']).icon).toBe('SiStripe')
    expect(getTechnologyReactIcon('Supabase', ['databases']).icon).toBe('SiSupabase')
    expect(getTechnologyReactIcon('Vercel', ['paas']).icon).toBe('SiVercel')
    expect(getTechnologyReactIcon('UnknownCustomHost', ['hosting']).icon).toBe('LuHardDrive')
    expect(getTechnologyReactIcon('UnknownCustomTool', ['cdn']).icon).toBe('LuGlobe')
  })

  it('resolves every technology across all 28 fingerprint files to a valid non-empty SVG', () => {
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
