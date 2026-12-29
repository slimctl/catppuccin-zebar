import { For, Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { focusedWindow } from '../utils/workspace';
import type { Output } from '../zebar/providers';
import { FocusedApp } from './FocusedApp';

export function Workspaces(props: { glazewm: NonNullable<Output['glazewm']> }) {
  // Looked for in the workspace on this bar's monitor, so that other monitors' bars leave it out.
  const focused = () => focusedWindow(props.glazewm.displayedWorkspace);

  return (
    <nav class="pill gap-1 px-0.5">
      <For each={props.glazewm.currentWorkspaces}>
        {(workspace) => (
          <button
            type="button"
            class={[
              'h-5.5 min-w-5.5 cursor-pointer rounded-full px-2',
              {
                'bg-accent text-ctp-base': workspace.hasFocus,
                'bg-ctp-surface1': !workspace.hasFocus && workspace.isDisplayed,
                'hover:bg-ctp-surface0': !workspace.hasFocus,
                'text-ctp-overlay1 latte:text-ctp-subtext0':
                  !workspace.hasFocus && workspace.children.length === 0,
              },
            ]}
            onClick={() => props.glazewm.runCommand(`focus --workspace ${workspace.name}`)}
          >
            {workspace.displayName ?? workspace.name}
          </button>
        )}
      </For>
      <Show when={isVisible('workspaces.app') && focused()}>
        {(window) => <FocusedApp window={window()} glazewm={props.glazewm} />}
      </Show>
    </nav>
  );
}
