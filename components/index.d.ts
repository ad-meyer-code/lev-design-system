// Lev Family Health components — types as documentation. Each block is the component's own .d.ts, as written.

// ── ActionCards ──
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

// ── ClosingBand ──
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

// ── HeadlineBlock ──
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

// ── HoursTable ──
/**
 * @startingPoint section="Components" subtitle="Divided columns, community calendar" viewport="700x220"
 */
export interface HoursTableColumn {
  day: string;
  /** Rendered as-is; use a literal line break where needed by splitting into separate lines in JSX. */
  hours: React.ReactNode;
}
export interface HoursTableProps {
  subtitle?: string;
  title?: string;
  /** Column order matters — Motzei Shabbos gets its own column, always last. */
  columns: HoursTableColumn[];
  style?: React.CSSProperties;
}

// ── LocationBlock ──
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

// ── Logo ──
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

// ── PhotoFrame ──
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

// ── ServiceChips ──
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

// ── ShapeAccent ──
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

// ── TestimonialCard ──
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
