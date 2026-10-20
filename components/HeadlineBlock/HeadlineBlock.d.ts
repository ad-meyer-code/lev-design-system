/**
 * @startingPoint section="Components" subtitle="Eyebrow, display headline, standfirst" viewport="700x260"
 */
export interface HeadlineBlockProps {
  /** Occasion-setting kicker, semibold uppercase sky — e.g. "A Voch of Care!" */
  eyebrow?: string;
  /** The serif promise. Headline never explains — keep it to 2-4 words per line. */
  headline?: React.ReactNode;
  /** The explaining line — this is where the offer/detail goes, not the headline. */
  standfirst?: string;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}
