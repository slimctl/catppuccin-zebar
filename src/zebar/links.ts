import * as zebar from 'zebar';
import pack from '../../zpack.json';

// zpack.json must allow each of these addresses word for word.
const open = (url: string) =>
  // A link would open inside the widget window.
  zebar.shellExec('rundll32.exe', ['url.dll,FileProtocolHandler', url]);

export const openRepository = () => open(pack.repositoryUrl);

export const openFeedback = () => open(`${pack.repositoryUrl}/issues/new/choose`);

export const openBluetoothSettings = () => open('ms-settings:bluetooth');

export const openNetworkSettings = (cable: boolean) =>
  open(cable ? 'ms-settings:network-status' : 'ms-settings:network-wifi');
