// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest'
import { createManifest } from '../scripts/manifest.mjs'

describe('MV3 manifest generator', () => {
  it('builds a Chromium service_worker manifest with minimal permissions', () => {
    const manifest = createManifest('chrome', '1.0.0')
    expect(manifest.manifest_version).toBe(3)
    expect(manifest.description).toBe(
      'Free & open-source web technology profiler that reveals what software and tools power a website.',
    )
    expect(manifest.permissions).toEqual(['activeTab', 'scripting', 'storage', 'webRequest'])
    expect(manifest.host_permissions).toEqual(['http://*/*', 'https://*/*'])
    expect(manifest.web_accessible_resources).toEqual([
      { resources: ['scripts/injected.js'], matches: ['http://*/*', 'https://*/*'] },
    ])
    expect(manifest.background).toEqual({ service_worker: 'scripts/background.js' })
    expect(manifest.icons['128']).toBe('icons/icon-128.png')
  })

  it('builds an Edge manifest compatible with Chromium MV3', () => {
    const manifest = createManifest('edge', '1.0.0')
    expect(manifest.background).toEqual({ service_worker: 'scripts/background.js' })
  })

  it('builds a Firefox MV3 manifest with background.scripts and gecko settings', () => {
    const manifest = createManifest('firefox', '1.0.0')
    expect(manifest.background).toEqual({ scripts: ['scripts/background.js'] })
    if (!('browser_specific_settings' in manifest)) {
      throw new Error('Expected browser_specific_settings on Firefox manifest')
    }
    expect(manifest.browser_specific_settings.gecko.id).toBe('stackspecula@stackspecula.org')
    expect(manifest.browser_specific_settings.gecko.strict_min_version).toBe('140.0')
    expect(manifest.browser_specific_settings.gecko.data_collection_permissions).toEqual({
      required: ['none'],
    })
    expect(manifest.browser_specific_settings.gecko_android?.strict_min_version).toBe('142.0')
  })
})
