/**
 * @startingPoint section="Components" subtitle="Quarter arc, square, chevron primitive" viewport="700x160"
 */
export interface ShapeAccentProps {
  shape?: 'arc' | 'square' | 'chevron';
  /** Any --lev- colour token suffix, e.g. "sky", "royal". */
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}
