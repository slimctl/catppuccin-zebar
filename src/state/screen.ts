import { createSignal } from 'solid-js';

// Tailwind's 2xl: below it, the bar leaves out the Wi-Fi name and the network speeds.
// Optional because tests have no screen.
const query = window.matchMedia?.('(width < 96rem)');
const [isNarrow, setNarrow] = createSignal(query?.matches ?? false);
query?.addEventListener('change', () => setNarrow(query.matches));

export { isNarrow };
