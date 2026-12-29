import { type Element, type ParentProps, Show } from 'solid-js';
import { MenuOption } from '../MenuOption';
import { Section } from './Section';
import { TextInput } from './TextInput';

/** A titled search field. The results go in as children. */
export function SearchBox(
  props: ParentProps<{
    title: Element;
    placeholder: string;
    query: string;
    onQuery: (query: string) => void;
    /** Pressing Enter. */
    onSubmit?: () => void;
    onFocus?: () => void;
    /** Shows a button that goes back to the default. */
    onReset?: () => void;
    resetLabel: string;
    /** A status line below the results. Empty shows nothing. */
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
        <TextInput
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
