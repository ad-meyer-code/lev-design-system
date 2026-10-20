/**
 * @startingPoint section="Components" subtitle="Pomona and Monsey, one practice" viewport="700x180"
 */
export interface LocationBlockProps {
  /** Order is Pomona then Monsey when both appear. */
  locations?: ('pomona' | 'monsey')[];
  /** true = reversed treatment for use inside the navy closing band. */
  onDark?: boolean;
  style?: React.CSSProperties;
}
