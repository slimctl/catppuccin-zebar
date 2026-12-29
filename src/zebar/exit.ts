import * as zebar from 'zebar';

/** Quits Zebar, which closes the bar on every monitor. Allowed in zpack.json. */
export const exitZebar = () => zebar.shellExec('taskkill.exe', ['/IM', 'zebar.exe', '/F']);
