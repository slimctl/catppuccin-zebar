/** A GlazeWM workspace, split or window: only what is read here. */
type Container = {
  type: string;
  id: string;
  hasFocus?: boolean;
  processName?: string;
  title?: string;
  children?: Container[];
};

// Windows apps whose process name is not what people call them.
const NAMES: Record<string, string> = {
  msedge: 'Edge',
  chrome: 'Chrome',
  firefox: 'Firefox',
  'ms-teams': 'Teams',
  olk: 'Outlook',
  outlook: 'Outlook',
  winword: 'Word',
  excel: 'Excel',
  powerpnt: 'PowerPoint',
  code: 'VS Code',
  windowsterminal: 'Terminal',
  explorer: 'Explorer',
  systemsettings: 'Settings',
};

export function appName({
  processName = '',
  title = '',
}: {
  processName?: string;
  title?: string;
}) {
  // Many Store apps share this process, so only the title tells them apart.
  if (processName === 'ApplicationFrameHost') return title;
  return (
    NAMES[processName.toLowerCase()] ?? processName.charAt(0).toUpperCase() + processName.slice(1)
  );
}

/** The window with the focus in the container. Splits hold more windows and splits. */
export function focusedWindow(container: Container): Container | undefined {
  if (container.type === 'window') return container.hasFocus ? container : undefined;
  return (container.children ?? []).map(focusedWindow).find(Boolean);
}
