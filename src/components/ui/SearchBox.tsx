import { type Element, type ParentProps, Show } from 'solid-js';
import { MenuOption } from './MenuOption';
import { Section } from './Section';

export function SearchBox(
  props: ParentProps<{
    title: Element;
    placeholder: string;
    query: string;
    onQuery: (query: string) => void;
    onSubmit?: () => void;
    onFocus?: () => void;
    onReset?: () => void;
    resetLabel: string;
    message: string;
  }>,
) {
  const submit = (event: SubmitEvent) => {
    event.preventDefault();
    props.onSubmit?.();
  };

  return (
    <Section title={props.title}>
      <form class="flex gap-1" onSubmit={submit}>
        <input
          class="h-6 min-w-0 flex-1 rounded-full bg-ctp-surface0 px-3 outline-none focus:ring-1 focus:ring-accent"
          placeholder={props.placeholder}
          value={props.query}
          onFocus={() => props.onFocus?.()}
          onInput={(event) => props.onQuery(event.currentTarget.value)}
        />
        <Show when={props.onReset}>
          <MenuOption active={false} onClick={() => props.onReset?.()}>
            {props.resetLabel}
          </MenuOption>
        </Show>
      </form>
      {props.children}
      <Show when={props.message}>
        <p class="text-ctp-subtext0">{props.message}</p>
      </Show>
    </Section>
  );
}
