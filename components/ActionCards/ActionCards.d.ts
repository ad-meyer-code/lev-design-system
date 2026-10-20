/**
 * @startingPoint section="Components" subtitle="Stacked, descending-width instruction blocks" viewport="700x260"
 */
export interface ActionCardsProps {
  /** Optional display-serif intro line above the stack, e.g. "What parents should do now:" */
  intro?: string;
  /** One instruction per card, rendered in stacked, descending-width order top to bottom. */
  items: string[];
  /** true = navy alert ground with graduated royal tints; false = plain royal cards on cream. */
  onDark?: boolean;
  style?: React.CSSProperties;
}
