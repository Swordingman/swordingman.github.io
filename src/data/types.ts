/**
 * Content types.
 *
 * Design constraint: the site makes "verified fact" and "editorial
 * description" distinguishable at a glance. Every displayed fact carries an
 * `evidence` note pointing at the source (source tree, git history, Steam
 * Workshop record, or resume) it was verified against.
 */

/** Publication status. 'in-development' must never render without a label. */
export type ProjectStatus = "done" | "in-development";

/** A single verifiable number shown in a meta rail or fact bar. */
export interface Fact {
  /** Rendered large, in serif/mono. Digits where possible. */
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
  /** One clause of plain description. Concrete, no marketing fluff. */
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

export interface ExternalRef {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  /** Rendered as the meta-rail status stamp. */
  status: ProjectStatus;
  /** e.g. "2026.05 – 2026.11". */
  year: string;
  /** Display name of the character, e.g. "斥罪". */
  character: string;
  /** Game, using the site's Chinese naming convention. */
  game: string;
  /** Verified community traction record (e.g. Steam Workshop subscribers/rating). */
  traction?: string;
  /** One-sentence positioning. Concrete, no filler. */
  summary: string;
  /** Metric strip. Verified numbers only. */
  facts: Fact[];
  /** Bullet list of design & engineering points worth showing. */
  highlights: Highlight[];
  /** Rows for the meta rail (engine, scale, languages, ...). */
  meta: { label: string; value: string }[];
  /** Screenshots, in display order. */
  figures?: Figure[];
  /** Primary external repository. */
  repo: ExternalRef;
  /** Additional links (e.g. Steam Workshop page). */
  extraLinks?: ExternalRef[];
  /** True for the flagship full-width projects. */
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
  /** Subtle role focus line aligning with career tracks. */
  roles: string;
}

export interface HeroSlide {
  id: string;
  tab: string;
  figure: Figure;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  stack: string[];
  summary: string;
  bullets: string[];
}

export interface EngineeringProject {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  stack: string[];
  summary: string;
  highlights: Highlight[];
  links: ExternalRef[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}
