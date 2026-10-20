/**
 * @startingPoint section="Components" subtitle="Lev Listens — patient voice, initials only" viewport="700x260"
 */
export interface TestimonialCardProps {
  /** Run verbatim — never tidy grammar or composite quotes. */
  quote: string;
  /** Initials only, e.g. "B. T." — never a full name. */
  initials: string;
  /** Relative timestamp, e.g. "1 Week ago". */
  timestamp: string;
  /** Stagger a second card with this to make the list feel like a conversation. */
  offset?: boolean;
  style?: React.CSSProperties;
}
