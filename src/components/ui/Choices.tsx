import { For } from 'solid-js';
import { MenuOption } from '../MenuOption';
import { Section } from './Section';

export function Choices<T extends string>(props: {
  title: string;
  options: readonly T[];
  value: T;
  onChoose: (option: T) => void;
}) {
  return (
    <Section title={props.title}>
      <div class="flex flex-wrap gap-1">
        <For each={props.options}>
          {(option) => (
            <MenuOption active={props.value === option} onClick={() => props.onChoose(option)}>
              <span class="capitalize">{option}</span>
            </MenuOption>
          )}
        </For>
      </div>
    </Section>
  );
}
