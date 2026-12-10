export default defineContentScript({
  matches: [
    '*://*.dan-ball.jp/javagame/dust/*',
    '*://*.dan-ball.jp/en/javagame/dust/*',
    '*://*.dan-ball.jp/javagame/dust2/*',
    '*://*.dan-ball.jp/en/javagame/dust2/*',
  ],
  main() {
    console.log('[Powderworks] content script loaded:', window.location.pathname);
  },
});
