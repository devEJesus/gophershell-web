/**
 * Map a user agent string to the platform used to highlight a download button.
 * Android, ChromeOS, iPhone and iPad have no build, so they give "other".
 * @param {string} ua
 * @returns {'windows' | 'linux' | 'other'}
 */
export function detectOs(ua) {
  if (/Android|CrOS|iPhone|iPad/.test(ua)) return 'other';
  if (/Windows/.test(ua)) return 'windows';
  if (/Linux|X11/.test(ua)) return 'linux';
  return 'other';
}
