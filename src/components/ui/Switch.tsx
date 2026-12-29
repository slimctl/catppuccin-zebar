/** Only the picture of an on/off switch: the button around it does the toggling. */
export function Switch(props: { on: boolean }) {
  return (
    <span
      class={[
        'flex h-4 w-8 shrink-0 items-center rounded-full px-0.5',
        props.on ? 'bg-accent' : 'bg-ctp-surface1',
      ]}
    >
      <span
        class={[
          'size-3 rounded-full transition-transform',
          props.on ? 'translate-x-4 bg-ctp-base' : 'bg-ctp-subtext0',
        ]}
      />
    </span>
  );
}
