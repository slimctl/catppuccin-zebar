import AppWindow from '@lucide/solid/icons/app-window';
import { For } from 'solid-js';
import { appName } from '../utils/workspace';
import type { Output } from '../zebar/providers';
import { Panel } from './Panel';
import { ActionButton } from './ui/ActionButton';

// GlazeWM commands, with the labels their buttons show.
const ACTIONS = [
  ['Float or tile', 'toggle-floating'],
  ['Fullscreen', 'toggle-fullscreen'],
  ['Minimize', 'toggle-minimized'],
  ['Close', 'close'],
] as const;

/** The name of the focused app, with a panel of things to do with its window. */
export function FocusedApp(props: {
  window: { id: string; processName?: string; title?: string };
  glazewm: NonNullable<Output['glazewm']>;
}) {
  const run = (command: string) =>
    props.glazewm
      .runCommand(command, props.window.id)
      .catch((error) => console.error('Cannot run the command:', error));

  return (
    // The padding holds the highlight, which a panel's item draws outside its own room.
    <span class="flex px-2">
      <Panel
        title="Window"
        icon={<AppWindow size={14} class="text-ctp-lavender accent-icons:text-accent" />}
        label={<span class="max-w-24 truncate 2xl:max-w-48">{appName(props.window)}</span>}
      >
        <span class="truncate" title={props.window.title}>
          {props.window.title}
        </span>
        <For each={ACTIONS}>
          {([label, command]) => <ActionButton onClick={() => run(command)}>{label}</ActionButton>}
        </For>
        <span class="text-ctp-subtext0">Move to workspace</span>
        <div class="flex flex-wrap gap-1">
          <For each={props.glazewm.allWorkspaces}>
            {(workspace) => (
              <ActionButton onClick={() => run(`move --workspace ${workspace.name}`)}>
                {workspace.displayName ?? workspace.name}
              </ActionButton>
            )}
          </For>
        </div>
      </Panel>
    </span>
  );
}
