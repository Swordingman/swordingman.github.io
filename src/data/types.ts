/**
 * Content types.
 *
 * Design constraint (PORTFOLIO_PHASE3_SPEC.md §1.3): the site must make
 * "verified fact" and "editorial description" distinguishable at a glance.
 * So every displayed fact carries an `evidence` note pointing at the source
 * it was verified against during phase 1. Nothing may reach a component
 * without one.
 */

/** Publication status. 'in-development' must never render without a label. */
export type ProjectStatus = "done" | "in-development";

/** A single verifiable number shown in a meta rail or fact bar. */
export interface Fact {
  /** Rendered large, in mono. Digits only where possible. */
  value: string;
  /** Rendered small, underneath or after the value. */
  label: string;
  /** Where this was verified. Never rendered; kept for maintenance. */
  evidence: string;
}

/** One bullet in a "most worth showing" list. */
export interface Highlight {
  /** Short lead-in, e.g. "双分支加载器". Rendered emphasised. */
  lead: string;
  /** One clause of plain description. No adjectives, no marketing. */
  body: string;
}

/** A screenshot. Dimensions are declared so the box is reserved before load. */
export interface Figure {
  /** Path under public/, e.g. "/media/x.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Rendered narrower than the column when the source is small. */
  maxWidth?: number;
  /** "portrait" shrink-wraps a narrow source instead of stretching it. */
  shape?: "wide" | "portrait";
}

export interface Project {
  id: string;
  /** Rendered as the meta-rail status stamp. */
  status: ProjectStatus;
  /** e.g. "2026". Must be the year confirmed by the author (A1). */
  year: string;
  /** Display name of the character, e.g. "斥罪". */
  character: string;
  /** Game, using the site's Chinese naming convention (spec §7). */
  game: string;
  /** One-sentence positioning. Concrete, no filler. */
  summary: string;
  /** Metric strip. Only numbers verified in phase 1. */
  facts: Fact[];
  /** Bullet list of engineering points worth showing. */
  highlights: Highlight[];
  /** Rows for the meta rail (engine, languages, ...). */
  meta: { label: string; value: string }[];
  /** Screenshots, in display order. Empty means the no-image layout is used. */
  figures?: Figure[];
  /** External repository. Rendered with a trailing arrow, never "download". */
  repo: { label: string; href: string };
  /** True for the single highest-weight project (full-width layout). */
  featured?: boolean;
}

export interface HeroStat {
  value: string;
  label: string;
  evidence: string;
}

export interface HeroCopy {
  /** Line 1 — the identity statement. */
  lead: string;
  /** Line 2 — how problems get solved. */
  method: string;
  /** Line 3 — the span of the work. */
  span: string;
}

