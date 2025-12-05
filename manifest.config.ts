import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: 'Focus: Block Websites & Plan your Goals',
  version: '1.20',
  description: 'Block distractions and plan your goals.',
  "chrome_url_overrides": {
    "newtab": "src/theme-page/index.html"
  },
  action: {
    default_popup: 'src/popup/index.html',
    default_title: 'Focus: Block Websites & Plan your Goals',
    default_icon: {
      16: 'images/128.png',
      32: 'images/128.png',
      48: 'images/128.png',
      128: 'images/128.png',
    },
  },
  permissions: ["webRequest",
    "webRequestBlocking",
    "storage",
    "tabs"],
  content_scripts: [{
    js: ['src/content/main.tsx'],
    matches: ['https://*/*'],
  }],
  content_security_policy: {
    extension_pages: "script-src 'self'; object-src 'self'"
  },
  background: {
    service_worker: 'src/background/background.ts',
    type: 'module'
  },
  host_permissions: [
    "https://*/*",
    "http://*/*"
  ],
  web_accessible_resources: [
    {
      resources: ["images/*"],
      matches: ["<all_urls>"]
    }
  ]
})
