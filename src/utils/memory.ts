/** The lines of scripts/memory.ps1: `name|bytes`. */
export function parseTopApps(output: string) {
  return output
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name = '', bytes] = line.split('|');
      return { name, bytes: Number(bytes) };
    });
}
