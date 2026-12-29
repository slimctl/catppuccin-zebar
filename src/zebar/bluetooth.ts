import * as zebar from 'zebar';
import { parseDevices } from '../utils/bluetooth';
import source from './bluetooth.ps1?raw';

// A checkout on Windows may add carriage returns, which the permission pattern does not have.
const SCRIPT = source.replaceAll('\r', '');

/** The connected Bluetooth devices. */
export async function listDevices() {
  const result = await zebar.shellExec('powershell.exe', ['-NoProfile', '-Command', SCRIPT]);
  if (result.code !== 0) throw new Error(`Cannot list Bluetooth devices: ${result.stderr}`);
  return parseDevices(result.stdout);
}
