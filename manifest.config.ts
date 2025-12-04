import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: 'Focus: Block Distractions',
  version: '1.20',
  description: 'Block distractions and focus on your goals.',
  "chrome_url_overrides": {
    "newtab": "react-page/theme.html"
  },
  action: {
    default_popup: 'src/popup/index.html',
    default_title: 'Focus: Block Distractions',
    default_icon: {
      16: 'images/128.png',
      32: 'images/128.png',
      48: 'images/128.png',
      128: 'images/128.png',
    },
  },
  permissions: ["tabs"],
  content_scripts: [{
    js: ['src/content/main.tsx'],
    matches: ['https://*/*'],
  }],
  content_security_policy: {
    extension_pages: "script-src 'self'; object-src 'self'"
  },

})
