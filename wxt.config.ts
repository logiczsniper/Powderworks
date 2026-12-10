import { defineConfig } from 'wxt';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  manifest: ({ browser }) => ({
    name: 'Powderworks',
    description:
      'PNG stego-cartridges and pixel-art generator for DAN-BALL Powder Game 1 & 2.',
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'powderworks@powderworks.ext',
              strict_min_version: '140.0',
              data_collection_permissions: {
                required: ['none'],
              },
            },
          },
        }
      : {}),
  }),
});
