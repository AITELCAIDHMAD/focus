import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: 'ATS Resume Builder | Customize your Resume AI',
  version: '1.20',
  description: 'Customize your Resume per job post, ATS Friendly templates, standout from the crowd using AI with ATS Score checker',
  action: {
    default_popup: 'src/popup/index.html',

    default_icon: {
      16: 'images/icon16.png',
      32: 'images/icon32.png',
      48: 'images/icon48.png',
      128: 'images/icon128.png',
    },
  },
  icons: {
    16: 'images/icon16.png',
    32: 'images/icon32.png',
    48: 'images/icon48.png',
    128: 'images/icon128.png',
  },
  content_scripts: [{
    js: ['src/content/main.tsx'],
    matches: ['https://*/*'],
  }],
})
