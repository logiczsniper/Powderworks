import { appendRowToInputTableBodyIfNotPresent } from '@/utils/dom';
import { logDebug, logError } from '@/utils/log';

export default defineContentScript({
  matches: [
    '*://*.dan-ball.jp/javagame/dust/*',
    '*://*.dan-ball.jp/en/javagame/dust/*',
    '*://*.dan-ball.jp/javagame/dust2/*',
    '*://*.dan-ball.jp/en/javagame/dust2/*',
  ],
  main() {
    logDebug('Content script loaded:', window.location.pathname);
    try {
      if (appendRowToInputTableBodyIfNotPresent()) logDebug('Row appended to input table body.');
      else logDebug('Row already present in input table body.');
    } catch (error) {
      logError('Error appending row to input table body:', error);
    }
  },
});
