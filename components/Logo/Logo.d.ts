/**
 * @startingPoint section="Brand" subtitle="All 9 Lev lockups and 4 marks in one component" viewport="700x220"
 */
export interface LogoProps {
  /** Which lockup/mark to render. Pick the one built for the ground you're on. */
  variant?: 'primary' | 'black' | 'white' | 'navy' | 'wh-primary' | 'wh-light' | 'wh-deep' | 'wh-figure' | 'wh-figure-light' | 'mark' | 'mark-reversed' | 'mark-womens' | 'mark-womens-figure';
  /** Relative path to the assets/ directory holding the SVGs. */
  assetsPath?: string;
  /** Rendered width in px; height is automatic. */
  width?: number;
  alt?: string;
}
