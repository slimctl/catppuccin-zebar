import pack from '../../zpack.json';

/** Whether zpack.json lets the widget run this, checked the way Zebar does. */
export const allowed = (program: string, args: string) =>
  pack.widgets[0]?.privileges.shellCommands.some(
    (rule) => rule.program === program && new RegExp(rule.argsRegex).test(args),
  );
