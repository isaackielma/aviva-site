export type Lang = "pt" | "en";
export type L<T> = Record<Lang, T>;

export type Pic = { src: string; cap: string };
export type Item = { t: string; d: string };
/** A headline figure: the value and what it measures. */
export type Fig = { v: string; k: string };

/** Everything a project page shows. Every section after the hero is optional. */
export type Project = {
  slug: string;
  name: string;
  where: string;
  card: { img: string; line: string; status: string };
  seo: { title: string; description: string };
  hero: { img: string; place: string; h1a: string; h1b: string; lead: string };
  /** The project in a few large figures, right under the opening image. */
  numbers?: Fig[];
  statement?: { text: string; body: string; img?: Pic };
  /** A day in the place: large illustrative images with a title and a line each. */
  experience?: { kicker: string; h2: string; lead: string; items: { src: string; t: string; d: string }[]; note: string };
  /** The place, told in full-screen chapters. */
  story?: { kicker: string; h2: string; lead: string; chapters: { img: string; tag: string; h: string; d: string }[] };
  rows?: { title: string; items: (Item & { img: string; meta?: string })[] };
  facts?: { title: string; lead?: string; items: [string, string][]; note?: string; plan?: Pic };
  /** The investment case: headline figures, supporting tables and the basis of the numbers. */
  finance?: { kicker: string; h2: string; lead: string; kpis: (Fig & { s?: string })[]; tables: { title: string; rows: [string, string][] }[]; note: string };
  /** Everyday life in the place, as a large photo mosaic. */
  life?: { h2: string; lead: string; imgs: Pic[] };
  gallery?: { items: Pic[]; note: string };
  panel?: { img: string; kicker: string; h2: string; lead: string; items: Item[] };
  place?: { h2: string; lead: string; imgs: Pic[] };
  roadmap?: { h2: string; lead?: string; steps: { when: string; t: string; d: string }[] };
};
