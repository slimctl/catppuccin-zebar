import { parseDevices } from '../utils/bluetooth';
import { runScript } from './powershell';
import script from './scripts/bluetooth.ps1?raw';

/** The connected Bluetooth devices. */
export async function listDevices() {
  const result = await runScript(script);
  if (result.code !== 0) throw new Error(`Cannot list Bluetooth devices: ${result.stderr}`);
  return parseDevices(result.stdout);
}
