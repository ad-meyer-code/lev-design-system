/**
 * @startingPoint section="Components" subtitle="The navy band that ends every piece" viewport="700x220"
 */
export interface ClosingBandProps {
  /** Relative path to assets/ for the navy logo lockup. */
  assetsPath?: string;
  /** Show the service-chip row straddling the band's top edge (the standard treatment). */
  showChips?: boolean;
  style?: React.CSSProperties;
}
