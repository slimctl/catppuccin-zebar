import type { Element, ParentProps } from 'solid-js';

export function Section(props: ParentProps<{ title: Element }>) {
  return (
    <section class="flex flex-col gap-2">
      <h2 class="text-ctp-subtext0">{props.title}</h2>
      {props.children}
    </section>
  );
}
