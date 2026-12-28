/**
 * Text that slides open while the parent with the `group` class is hovered. Put it first in that
 * parent: the pill then grows leftwards and the icon stays under the mouse.
 */
export function HoverDetails(props: { text: string }) {
  return (
    <span class="-mr-1 max-w-0 overflow-hidden whitespace-nowrap text-ctp-subtext0 opacity-0 transition-all duration-300 group-hover:mr-1 group-hover:max-w-80 group-hover:opacity-100">
      {props.text}
    </span>
  );
}
