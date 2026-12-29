import Bug from '@lucide/solid/icons/bug';
import { reportBug } from '../zebar/report';

export function ReportButton() {
  return (
    <button
      type="button"
      class="flex h-6 cursor-pointer items-center justify-center gap-2 rounded-full bg-ctp-surface0 px-3 hover:text-accent"
      onClick={() => reportBug().catch((error) => console.error('Cannot open the browser:', error))}
    >
      <Bug size={12} />
      Report a bug
    </button>
  );
}
