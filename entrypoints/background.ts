export default defineBackground(() => {
  console.log('[Powderworks] background ready', { id: browser.runtime.id });
});
