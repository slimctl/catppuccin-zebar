import * as zebar from 'zebar';

// Must match the pattern in zpack.json exactly.
const NEW_ISSUE = 'https://github.com/slimctl/catppuccin-zebar/issues/new?template=bug_report.yml';

/**
 * Opens in the default browser. A link would open inside the widget window, and explorer.exe opens a
 * folder instead when the address has a `?`.
 */
export const reportBug = () =>
  zebar.shellExec('rundll32.exe', ['url.dll,FileProtocolHandler', NEW_ISSUE]);
