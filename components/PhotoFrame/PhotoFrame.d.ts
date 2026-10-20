/**
 * @startingPoint section="Components" subtitle="Photo plus opposing royal square / sky arc" viewport="700x220"
 */
export interface PhotoFrameProps {
  /** Image URL. Omit to show a placeholder gradient block. */
  src?: string;
  alt?: string;
  placeholderLabel?: string;
  style?: React.CSSProperties;
}
