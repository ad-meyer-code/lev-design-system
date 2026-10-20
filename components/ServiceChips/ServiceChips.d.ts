/**
 * @startingPoint section="Components" subtitle="Four services, filled/active/outline states" viewport="700x180"
 */
export interface ServiceChipsProps {
  /** Fixed order: Pediatrics, Adult Primary, Family Care, Women's Health — don't reorder. */
  items?: string[];
  /** Index of the chip to render in the white "active" state (one per page, max). */
  activeIndex?: number;
  /** Base fill for non-active chips. */
  variant?: 'royal' | 'sky' | 'outline';
  style?: React.CSSProperties;
}
