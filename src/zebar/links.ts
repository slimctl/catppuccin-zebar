import * as zebar from 'zebar';
import pack from '../../zpack.json';

// zpack.json must allow this address word for word.
const open = (url: string) =>
  // A link would open inside the widget window.
  zebar.shellExec('rundll32.exe', ['url.dll,FileProtocolHandler', url]);

export const openFeedback = () => open(`${pack.repositoryUrl}/issues/new/choose`);
