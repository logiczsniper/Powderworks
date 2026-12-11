function logDebug(...message: Array<any>): void {
  console.debug('[Powderworks]', ...message);
}

function logError(...message: Array<any>): void {
  console.error('[Powderworks]', ...message);
}

export { logDebug, logError };
