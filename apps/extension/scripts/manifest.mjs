// SPDX-License-Identifier: MIT

/**
 * Builds a Manifest V3 object tailored for chrome, edge, or firefox.
 * @param {'chrome' | 'edge' | 'firefox'} target
 * @param {string} version
 */
export function createManifest(target, version) {
  const base = {
    manifest_version: 3,
    name: 'Stackspecula',
    version,
    description:
      'Free & open-source web technology profiler that reveals what software and tools power a website.',
    icons: {
      16: 'icons/icon-16.png',
      32: 'icons/icon-32.png',
      48: 'icons/icon-48.png',
      128: 'icons/icon-128.png',
    },
    action: {
      default_title: 'Stackspecula',
      default_popup: 'index.html',
      default_icon: {
        16: 'icons/icon-16.png',
        32: 'icons/icon-32.png',
        48: 'icons/icon-48.png',
        128: 'icons/icon-128.png',
      },
    },
    options_ui: {
      page: 'index.html#/options',
      open_in_tab: true,
    },
    permissions: ['activeTab', 'scripting', 'storage', 'webRequest'],
    host_permissions: ['http://*/*', 'https://*/*'],
    web_accessible_resources: [
      {
        resources: ['scripts/injected.js'],
        matches: ['http://*/*', 'https://*/*'],
      },
    ],
    content_security_policy: {
      extension_pages: "script-src 'self'; object-src 'self';",
    },
  }

  if (target === 'firefox') {
    return {
      ...base,
      background: {
        scripts: ['scripts/background.js'],
      },
      browser_specific_settings: {
        gecko: {
          id: 'stackspecula@stackspecula.org',
          strict_min_version: '140.0',
          data_collection_permissions: {
            required: ['none'],
          },
        },
        gecko_android: {
          strict_min_version: '142.0',
        },
      },
    }
  }

  return {
    ...base,
    background: {
      service_worker: 'scripts/background.js',
    },
  }
}
