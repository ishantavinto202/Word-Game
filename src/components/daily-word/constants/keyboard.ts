export const KEYBOARD_ROWS: readonly (readonly string[])[] = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DELETE'],
];

export type KeyboardAction = 'letter' | 'enter' | 'delete';

export interface KeyboardKeyDef {
  key: string;
  action: KeyboardAction;
  flex: number;
}

export const KEYBOARD_LAYOUT: readonly KeyboardKeyDef[] = KEYBOARD_ROWS.flatMap((row) =>
  row.map((key) => ({
    key,
    action: key === 'ENTER' ? 'enter' : key === 'DELETE' ? 'delete' : 'letter',
    flex: key === 'ENTER' || key === 'DELETE' ? 1.5 : 1,
  })),
);
