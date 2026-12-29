import { setStackedSpeeds, stackedSpeeds } from '../state/preferences';
import { Switch } from './ui/Switch';

export function SpeedLayout() {
  return (
    // The margin lines the switch up with the ones above. Zebar's stylesheet resets button margins.
    <div class="-mr-10 flex flex-col">
      <button
        type="button"
        class="flex h-6 cursor-pointer items-center justify-between text-ctp-subtext0 hover:text-accent"
        onClick={() => setStackedSpeeds(!stackedSpeeds())}
      >
        Stacked speeds
        <Switch on={stackedSpeeds()} />
      </button>
    </div>
  );
}
