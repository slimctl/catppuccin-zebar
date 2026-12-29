import MessageSquare from '@lucide/solid/icons/message-square';
import { openFeedback } from '../zebar/links';

export function FeedbackButton() {
  return (
    <button
      type="button"
      class="flex h-6 cursor-pointer items-center justify-center gap-2 rounded-full bg-ctp-surface0 px-3 hover:text-accent"
      onClick={() =>
        openFeedback().catch((error) => console.error('Cannot open the browser:', error))
      }
    >
      <MessageSquare size={12} />
      Feedback
    </button>
  );
}
