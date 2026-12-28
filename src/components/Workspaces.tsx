import { For } from 'solid-js';
import type { Output } from '../zebar/providers';

export function Workspaces(props: { glazewm: NonNullable<Output['glazewm']> }) {
  return (
    <nav class="pill gap-1 px-1">
      <For each={props.glazewm.currentWorkspaces}>
        {(workspace) => (
          <button
            type="button"
            class={[
              'h-5 min-w-5 cursor-pointer rounded-full px-2',
              {
                'bg-accent text-ctp-base': workspace.hasFocus,
                'bg-ctp-surface1': !workspace.hasFocus && workspace.isDisplayed,
                'hover:bg-ctp-surface0': !workspace.hasFocus,
                // Dimmed when it has no windows.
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
    </nav>
  );
}
