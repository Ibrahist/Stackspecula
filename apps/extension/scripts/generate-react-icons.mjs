// SPDX-License-Identifier: MIT
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const extRoot = resolve(__dirname, '..')
const reactIconsDir = resolve(extRoot, 'node_modules/react-icons')

/** @type {Record<string, string[]>} */
const ICONS_TO_EXTRACT = {
  si: [
    // Programming languages
    'SiPhp',
    'SiPython',
    'SiRuby',
    'SiDotnet',
    'SiNodedotjs',
    'SiGo',
    'SiRust',
    'SiElixir',
    'SiScala',
    'SiPerl',
    'SiKotlin',
    'SiDart',
    'SiTypescript',
    'SiJavascript',
    'SiErlang',
    // Tech stacks
    'SiJamstack',
    'SiApache',
    'SiNginx',
    'SiNextdotjs',
    'SiNuxt',
    'SiWordpress',
    'SiShopify',
    'SiLaravel',
    'SiVite',
    'SiGraphql',
    'SiTrpc',
    'SiCloudflarepages',
    'SiGithubpages',
    'SiWebassembly',
    // JS Frameworks
    'SiReact',
    'SiVuedotjs',
    'SiAngular',
    'SiSvelte',
    'SiAstro',
    'SiRemix',
    'SiSolid',
    'SiQwik',
    'SiGatsby',
    'SiEmberdotjs',
    'SiAlpinedotjs',
    'SiPreact',
    'SiBackbonedotjs',
    // UI Frameworks
    'SiTailwindcss',
    'SiBootstrap',
    'SiMui',
    'SiBulma',
    'SiAntdesign',
    'SiChakraui',
    'SiSemanticuireact',
    'SiDaisyui',
    'SiVuetify',
    'SiPrimevue',
    'SiRadixui',
    'SiShadcnui',
    'SiMantine',
    'SiElement',
    // Cloud / CDN / Infra / DB / Payments / CMS / Libraries / Analytics / Browsers
    'SiCloudflare',
    'SiGithub',
    'SiGitlab',
    'SiStripe',
    'SiPaypal',
    'SiFastly',
    'SiVercel',
    'SiNetlify',
    'SiRender',
    'SiFlydotio',
    'SiRailway',
    'SiSupabase',
    'SiFirebase',
    'SiPostgresql',
    'SiMysql',
    'SiMongodb',
    'SiRedis',
    'SiSqlite',
    'SiCaddy',
    'SiTraefikproxy',
    'SiEnvoyproxy',
    'SiKong',
    'SiDocker',
    'SiWoocommerce',
    'SiElementor',
    'SiDrupal',
    'SiWix',
    'SiWebflow',
    'SiGhost',
    'SiJquery',
    'SiLodash',
    'SiGreensock',
    'SiThreedotjs',
    'SiAxios',
    'SiChartdotjs',
    'SiD3',
    'SiSocketdotio',
    'SiWebpack',
    'SiGoogleanalytics',
    'SiGoogletagmanager',
    'SiGoogle',
    'SiPlausibleanalytics',
    'SiMatomo',
    'SiPosthog',
    'SiMixpanel',
    'SiHotjar',
    'SiSentry',
    'SiDatadog',
    'SiHubspot',
    'SiMailchimp',
    'SiIntercom',
    'SiZendesk',
    'SiAuth0',
    'SiClerk',
    'SiSubstack',
    'SiMedium',
    'SiHugo',
    'SiJekyll',
    'SiHexo',
    'SiBlogger',
    'SiFramer',
    'SiDigitalocean',
    'SiHetzner',
    'SiAkamai',
    'SiHtml5',
    'SiLinux',
    'SiGooglechrome',
    'SiBrave',
    'SiFirefoxbrowser',
  ],
  fa6: ['FaJava', 'FaAws', 'FaMicrosoft', 'FaCss3Alt', 'FaFire', 'FaEdge'],
  di: ['DiHeroku', 'DiMagento'],
  lu: [
    'LuRadar',
    'LuSparkles',
    'LuLayers',
    'LuTerminal',
    'LuShieldCheck',
    'LuLock',
    'LuDatabase',
    'LuCpu',
    'LuPalette',
    'LuType',
    'LuSearch',
    'LuDownload',
    'LuSlidersHorizontal',
    'LuHouse',
    'LuCopy',
    'LuCheck',
    'LuArrowRight',
    'LuRefreshCw',
    'LuClipboardCheck',
    'LuGlobe',
    'LuServer',
    'LuCloud',
    'LuCode',
    'LuPlug',
    'LuTag',
    'LuMessageSquare',
    'LuMegaphone',
    'LuChartNoAxesCombined',
    'LuShoppingBag',
    'LuCookie',
    'LuArrowLeftRight',
    'LuZap',
    'LuBoxes',
    'LuFileCode',
    'LuRadio',
    'LuLayoutGrid',
    'LuNetwork',
    'LuHardDrive',
  ],
}

function extractPack(pack, names) {
  const src = readFileSync(resolve(reactIconsDir, pack, 'index.mjs'), 'utf-8')
  const out = {}
  for (const name of names) {
    const marker = `export function ${name} (props) {\n  return GenIcon(`
    const startIdx = src.indexOf(marker)
    if (startIdx === -1) {
      throw new Error(`Icon ${name} not found in react-icons/${pack}`)
    }
    const jsonStart = startIdx + marker.length
    const endMarker = ')(props);'
    const endIdx = src.indexOf(endMarker, jsonStart)
    if (endIdx === -1) {
      throw new Error(`Could not parse AST for ${name} in react-icons/${pack}`)
    }
    const ast = JSON.parse(src.slice(jsonStart, endIdx))
    out[name] = {
      viewBox: ast.attr?.viewBox ?? '0 0 24 24',
      stroke: pack === 'lu',
      children: (ast.child ?? []).map((c) => ({
        tag: c.tag,
        attr: c.attr ?? {},
      })),
    }
  }
  return out
}

const allIcons = {}
for (const [pack, names] of Object.entries(ICONS_TO_EXTRACT)) {
  Object.assign(allIcons, extractPack(pack, names))
}

const output = `// SPDX-License-Identifier: MIT
// Auto-generated from react-icons (si, fa6, di, lu) via scripts/generate-react-icons.mjs

export interface ReactIconChild {
  tag: string
  attr: Record<string, string>
}

export interface ReactIconDef {
  viewBox: string
  stroke?: boolean
  children: ReactIconChild[]
}

export const REACT_ICONS = ${JSON.stringify(allIcons, null, 2)} as const satisfies Record<
  string,
  ReactIconDef
>

export type ReactIconName = keyof typeof REACT_ICONS
`

const outPath = resolve(extRoot, 'src/utils/reactIconsData.ts')
writeFileSync(outPath, output, 'utf-8')
console.log(`Generated ${Object.keys(allIcons).length} react-icons definitions at ${outPath}`)
