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
