// SPDX-License-Identifier: MIT
import type { CategoryId } from '@webnaxx/fingerprints'
import type { ReactIconName } from './reactIconsData.js'

export interface TechnologyReactIcon {
  icon: ReactIconName
  color?: string
}

export const CATEGORY_REACT_ICON: Record<CategoryId, ReactIconName> = {
  'tech-stack': 'LuLayers',
  'primary-fonts': 'LuType',
  'primary-colors': 'LuPalette',
  'ui-frameworks': 'LuLayoutGrid',
  analytics: 'LuChartNoAxesCombined',
  cms: 'LuFileCode',
  ecommerce: 'LuShoppingBag',
  'web-servers': 'LuServer',
  blogs: 'LuFileCode',
  'page-builders': 'LuLayoutGrid',
  'font-scripts': 'LuType',
  performance: 'LuZap',
  'wordpress-plugins': 'LuPlug',
  'tag-managers': 'LuTag',
  databases: 'LuDatabase',
  paas: 'LuCloud',
  hosting: 'LuHardDrive',
  security: 'LuShieldCheck',
  'cookie-compliance': 'LuCookie',
  cdn: 'LuGlobe',
  'reverse-proxies': 'LuArrowLeftRight',
  'marketing-automation': 'LuMegaphone',
  'live-chat': 'LuMessageSquare',
  advertising: 'LuMegaphone',
  'javascript-frameworks': 'LuCode',
  'javascript-libraries': 'LuBoxes',
  'programming-languages': 'LuTerminal',
  miscellaneous: 'LuCpu',
}

const TECHNOLOGY_REACT_ICON_MAP: Array<[RegExp, TechnologyReactIcon]> = [
  // Programming languages (16)
  [/^php$|php\b/i, { icon: 'SiPhp', color: '#777BB4' }],
  [/^python$|django|gunicorn|uvicorn|pelican/i, { icon: 'SiPython', color: '#3776AB' }],
  [/^ruby$|rails|puma/i, { icon: 'SiRuby', color: '#CC342D' }],
  [/\bjava\b|tomcat|jetty|wildfly/i, { icon: 'FaJava', color: '#EA580C' }],
  [/\.net\b|asp\.net|c#/i, { icon: 'SiDotnet', color: '#512BD4' }],
  [/node\.js|express/i, { icon: 'SiNodedotjs', color: '#339933' }],
  [/^go$/i, { icon: 'SiGo', color: '#00ADD8' }],
  [/^rust$/i, { icon: 'SiRust', color: '#111827' }],
  [/^elixir$/i, { icon: 'SiElixir', color: '#4B275F' }],
  [/^scala$/i, { icon: 'SiScala', color: '#DC322F' }],
  [/^perl$/i, { icon: 'SiPerl', color: '#39457E' }],
  [/^kotlin$/i, { icon: 'SiKotlin', color: '#7F52FF' }],
  [/^dart$/i, { icon: 'SiDart', color: '#0175C2' }],
  [/^typescript$/i, { icon: 'SiTypescript', color: '#3178C6' }],
  [/^coldfusion$/i, { icon: 'FaFire', color: '#E2231A' }],
  [/^erlang$/i, { icon: 'SiErlang', color: '#A90533' }],

  // Tech stacks (15)
  [/\bjamstack\b/i, { icon: 'SiJamstack', color: '#F0047F' }],
  [/\blamp stack\b/i, { icon: 'SiApache', color: '#D22128' }],
  [/\blemp stack\b/i, { icon: 'SiNginx', color: '#009639' }],
  [/next\.js/i, { icon: 'SiNextdotjs', color: '#0F172A' }],
  [/\bnuxt\b/i, { icon: 'SiNuxt', color: '#00DC82' }],
  [/woocommerce/i, { icon: 'SiWoocommerce', color: '#96588A' }],
  [/elementor/i, { icon: 'SiElementor', color: '#92003B' }],
  [/wordpress/i, { icon: 'SiWordpress', color: '#21759B' }],
  [/shopify/i, { icon: 'SiShopify', color: '#7AB55C' }],
  [/laravel/i, { icon: 'SiLaravel', color: '#FF2D20' }],
  [/\bvite\b/i, { icon: 'SiVite', color: '#646CFF' }],
  [/graphql/i, { icon: 'SiGraphql', color: '#E10098' }],
  [/\btrpc\b/i, { icon: 'SiTrpc', color: '#2596BE' }],
  [/cloudflare pages/i, { icon: 'SiCloudflarepages', color: '#F38020' }],
  [/github pages/i, { icon: 'SiGithubpages', color: '#181717' }],
  [/aws|amazon|cloudfront/i, { icon: 'FaAws', color: '#FF9900' }],
  [/webassembly/i, { icon: 'SiWebassembly', color: '#654FF0' }],

  // JavaScript frameworks (16)
  [/^preact$/i, { icon: 'SiPreact', color: '#673AB8' }],
  [/\breact\b/i, { icon: 'SiReact', color: '#0EA5E9' }],
  [/\bvue(\.js)?\b/i, { icon: 'SiVuedotjs', color: '#4FC08D' }],
  [/\bangular\b/i, { icon: 'SiAngular', color: '#DD0031' }],
  [/\bsvelte/i, { icon: 'SiSvelte', color: '#FF3E00' }],
  [/\bastro\b/i, { icon: 'SiAstro', color: '#BC52EE' }],
  [/\bremix\b/i, { icon: 'SiRemix', color: '#121212' }],
  [/\bsolid/i, { icon: 'SiSolid', color: '#2C4F7C' }],
  [/\bqwik\b/i, { icon: 'SiQwik', color: '#AC7EF4' }],
  [/\bgatsby\b/i, { icon: 'SiGatsby', color: '#663399' }],
  [/\bember/i, { icon: 'SiEmberdotjs', color: '#E04E39' }],
  [/\balpine/i, { icon: 'SiAlpinedotjs', color: '#2D3441' }],
  [/\bbackbone/i, { icon: 'SiBackbonedotjs', color: '#0071B5' }],

  // UI frameworks (16)
  [/tailwind/i, { icon: 'SiTailwindcss', color: '#06B6D4' }],
  [/bootstrap/i, { icon: 'SiBootstrap', color: '#7952B3' }],
  [/material ui|\bmui\b/i, { icon: 'SiMui', color: '#007FFF' }],
  [/\bbulma\b/i, { icon: 'SiBulma', color: '#00D1B2' }],
  [/ant design/i, { icon: 'SiAntdesign', color: '#0170FE' }],
  [/chakra/i, { icon: 'SiChakraui', color: '#319795' }],
  [/semantic ui/i, { icon: 'SiSemanticuireact', color: '#35BDB2' }],
  [/daisyui/i, { icon: 'SiDaisyui', color: '#5A0EF8' }],
  [/vuetify/i, { icon: 'SiVuetify', color: '#1867C0' }],
  [/primevue/i, { icon: 'SiPrimevue', color: '#41B883' }],
  [/radix/i, { icon: 'SiRadixui', color: '#161618' }],
  [/shadcn/i, { icon: 'SiShadcnui', color: '#0F172A' }],
  [/mantine/i, { icon: 'SiMantine', color: '#339AF0' }],
  [/element plus/i, { icon: 'SiElement', color: '#409EFF' }],
  [/foundation|shoelace|css/i, { icon: 'FaCss3Alt', color: '#1572B6' }],

  // Cloud, CDN, Servers, Databases, Payments, CMS, Libraries, Analytics
  [/cloudflare/i, { icon: 'SiCloudflare', color: '#F38020' }],
  [/fastly/i, { icon: 'SiFastly', color: '#FF282D' }],
  [/akamai/i, { icon: 'SiAkamai', color: '#0096D6' }],
  [/vercel/i, { icon: 'SiVercel', color: '#0F172A' }],
  [/netlify/i, { icon: 'SiNetlify', color: '#00C7B7' }],
  [/heroku/i, { icon: 'DiHeroku', color: '#430098' }],
  [/\brender\b/i, { icon: 'SiRender', color: '#46E3B7' }],
  [/fly\.io/i, { icon: 'SiFlydotio', color: '#7B3FE4' }],
  [/railway/i, { icon: 'SiRailway', color: '#0B0D0E' }],
  [/digitalocean/i, { icon: 'SiDigitalocean', color: '#0080FF' }],
  [/hetzner/i, { icon: 'SiHetzner', color: '#D50C2D' }],
  [/supabase/i, { icon: 'SiSupabase', color: '#3ECF8E' }],
  [/firebase/i, { icon: 'SiFirebase', color: '#FFCA28' }],
  [/postgres/i, { icon: 'SiPostgresql', color: '#4169E1' }],
  [/mysql/i, { icon: 'SiMysql', color: '#4479A1' }],
  [/mongodb/i, { icon: 'SiMongodb', color: '#47A248' }],
  [/redis/i, { icon: 'SiRedis', color: '#DC382D' }],
  [/sqlite/i, { icon: 'SiSqlite', color: '#003B57' }],
  [/nginx|openresty/i, { icon: 'SiNginx', color: '#009639' }],
  [/apache/i, { icon: 'SiApache', color: '#D22128' }],
  [/caddy/i, { icon: 'SiCaddy', color: '#1F88C0' }],
  [/traefik/i, { icon: 'SiTraefikproxy', color: '#24A1C1' }],
  [/envoy/i, { icon: 'SiEnvoyproxy', color: '#AC6199' }],
  [/\bkong\b/i, { icon: 'SiKong', color: '#003459' }],
  [/docker/i, { icon: 'SiDocker', color: '#2496ED' }],
  [/stripe/i, { icon: 'SiStripe', color: '#635BFF' }],
  [/paypal/i, { icon: 'SiPaypal', color: '#00457C' }],
  [/magento/i, { icon: 'DiMagento', color: '#EE672F' }],
  [/drupal/i, { icon: 'SiDrupal', color: '#0678BE' }],
  [/\bwix\b/i, { icon: 'SiWix', color: '#0C6EFC' }],
  [/webflow/i, { icon: 'SiWebflow', color: '#146EF5' }],
  [/\bghost\b/i, { icon: 'SiGhost', color: '#15171A' }],
  [/framer/i, { icon: 'SiFramer', color: '#0055FF' }],
  [/substack/i, { icon: 'SiSubstack', color: '#FF6719' }],
  [/\bmedium\b/i, { icon: 'SiMedium', color: '#0F172A' }],
  [/\bhugo\b/i, { icon: 'SiHugo', color: '#FF4088' }],
  [/jekyll/i, { icon: 'SiJekyll', color: '#CC0000' }],
  [/\bhexo\b/i, { icon: 'SiHexo', color: '#0E83CD' }],
  [/blogger/i, { icon: 'SiBlogger', color: '#FF5722' }],
  [/jquery/i, { icon: 'SiJquery', color: '#0769AD' }],
  [/lodash/i, { icon: 'SiLodash', color: '#3492FF' }],
  [/\bgsap\b/i, { icon: 'SiGreensock', color: '#88CE02' }],
  [/three\.js/i, { icon: 'SiThreedotjs', color: '#0F172A' }],
  [/axios/i, { icon: 'SiAxios', color: '#5A29E4' }],
  [/chart\.js/i, { icon: 'SiChartdotjs', color: '#FF6384' }],
  [/\bd3\b/i, { icon: 'SiD3', color: '#F9A03C' }],
  [/socket\.io/i, { icon: 'SiSocketdotio', color: '#010101' }],
  [/webpack/i, { icon: 'SiWebpack', color: '#8DD6F9' }],
  [/google analytics/i, { icon: 'SiGoogleanalytics', color: '#E37400' }],
  [/google tag manager/i, { icon: 'SiGoogletagmanager', color: '#246FDB' }],
  [/google|gtag|adsense|recaptcha/i, { icon: 'SiGoogle', color: '#4285F4' }],
  [/plausible/i, { icon: 'SiPlausibleanalytics', color: '#5850EC' }],
  [/matomo/i, { icon: 'SiMatomo', color: '#3152A0' }],
  [/posthog/i, { icon: 'SiPosthog', color: '#1D4AFF' }],
  [/mixpanel/i, { icon: 'SiMixpanel', color: '#7856FF' }],
  [/hotjar/i, { icon: 'SiHotjar', color: '#FF3C00' }],
  [/sentry/i, { icon: 'SiSentry', color: '#362D59' }],
  [/datadog/i, { icon: 'SiDatadog', color: '#632CA6' }],
  [/hubspot/i, { icon: 'SiHubspot', color: '#FF7A59' }],
  [/mailchimp/i, { icon: 'SiMailchimp', color: '#FFE01B' }],
  [/intercom/i, { icon: 'SiIntercom', color: '#1F8DED' }],
  [/zendesk/i, { icon: 'SiZendesk', color: '#03363D' }],
  [/auth0/i, { icon: 'SiAuth0', color: '#EB5424' }],
  [/\bclerk\b/i, { icon: 'SiClerk', color: '#6C47FF' }],
  [/github/i, { icon: 'SiGithub', color: '#181717' }],
  [/gitlab/i, { icon: 'SiGitlab', color: '#FC6D26' }],
  [/microsoft|azure|iis/i, { icon: 'FaMicrosoft', color: '#00A4EF' }],
  [/javascript/i, { icon: 'SiJavascript', color: '#F7DF1E' }],
  [/html/i, { icon: 'SiHtml5', color: '#E34F26' }],
  [/linux/i, { icon: 'SiLinux', color: '#0F172A' }],
]

export function getCategoryReactIcon(categoryId: CategoryId): ReactIconName {
  return CATEGORY_REACT_ICON[categoryId] ?? 'LuCpu'
}

export function getTechnologyReactIcon(
  name: string,
  categories: CategoryId[] = [],
): TechnologyReactIcon {
  for (const [pattern, spec] of TECHNOLOGY_REACT_ICON_MAP) {
    if (pattern.test(name)) {
      return spec
    }
  }
  const primaryCategory = categories[0]
  if (primaryCategory) {
    return { icon: getCategoryReactIcon(primaryCategory) }
  }
  return { icon: 'LuCode' }
}

// Legacy Bootstrap Icon class helpers kept for compatibility
export const CATEGORY_ICON_CLASS: Record<CategoryId, string> = {
  'tech-stack': 'bi-layers-fill',
  'primary-fonts': 'bi-fonts',
  'primary-colors': 'bi-palette-fill',
  'ui-frameworks': 'bi-grid-1x2-fill',
  analytics: 'bi-bar-chart-line-fill',
  cms: 'bi-file-earmark-richtext-fill',
  ecommerce: 'bi-bag-check-fill',
  'web-servers': 'bi-server',
  blogs: 'bi-journal-text',
  'page-builders': 'bi-columns-gap',
  'font-scripts': 'bi-type',
  performance: 'bi-speedometer',
  'wordpress-plugins': 'bi-plug-fill',
  'tag-managers': 'bi-tags-fill',
  databases: 'bi-database-fill',
  paas: 'bi-cloud-upload-fill',
  hosting: 'bi-hdd-network-fill',
  security: 'bi-shield-check',
  'cookie-compliance': 'bi-cookie',
  cdn: 'bi-cloud-arrow-down-fill',
  'reverse-proxies': 'bi-arrow-left-right',
  'marketing-automation': 'bi-megaphone-fill',
  'live-chat': 'bi-chat-dots-fill',
  advertising: 'bi-badge-ad-fill',
  'javascript-frameworks': 'bi-braces-asterisk',
  'javascript-libraries': 'bi-box-seam-fill',
  'programming-languages': 'bi-terminal-fill',
  miscellaneous: 'bi-cpu-fill',
}

export function getCategoryIconClass(categoryId: CategoryId): string {
  return CATEGORY_ICON_CLASS[categoryId] ?? 'bi-cpu-fill'
}
