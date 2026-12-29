import type { JSX } from '@solidjs/web';

/** A rounded text field. Takes the usual input attributes. */
export function TextInput(props: Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'class'>) {
  return (
    <input
      {...props}
      class="h-6 min-w-0 flex-1 rounded-full bg-ctp-surface0 px-3 outline-none focus:ring-1 focus:ring-accent"
    />
  );
}
