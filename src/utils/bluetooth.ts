export type BluetoothDevice = { name: string; battery: number | null };

/** Reads the `name|battery` lines of bluetooth.ps1. */
export function parseDevices(output: string): BluetoothDevice[] {
  return output
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name = '', battery] = line.split('|');
      return { name, battery: battery ? Number(battery) : null };
    });
}
