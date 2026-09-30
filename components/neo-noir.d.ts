import type * as React from 'react';

/** Glyphs from JetBrains Mono (Martian Mono and Bodoni Moda lack most of them). */
export declare const glyphs: {
  next: '→'; out: '↗'; back: '←'; live: '●'; idle: '□'; archived: '■';
  mark: '◆'; up: '▲'; down: '▼'; close: '✕'; section: '§';
};

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** primary: sapphire scooped cartouche, once per view. ghost: line-strong cartouche, the default. text: words over a broad-nib swash. */
  variant?: 'primary' | 'ghost' | 'text';
  /** sm is 36px tall (scoop-sm) and only sits beside a full-size Button. */
  size?: 'md' | 'sm';
  /** Renders an <a> instead of a <button>. */
  href?: string;
  /** A glyph after the label, e.g. glyphs.next or glyphs.out. Jumps 4px on hover. */
  glyph?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export declare const HCMC: string;

export interface SheetProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Section number, drawn as a giant cropped Bodoni numeral. */
  number?: number;
  /** A few words; set uppercase. */
  title: React.ReactNode;
  /** Short refs above the title: "Sheet 12", coordinates, "1:25 000". */
  refs?: React.ReactNode[];
  /** Title element. Default h2. */
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  /** Which dry-brush stroke (0 or 1). */
  brush?: number;
  /** Draw the brush in once (first Sheet on a page). */
  draw?: boolean;
}
export declare function Sheet(props: SheetProps): React.ReactElement;

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** scale: a map scale bar into an ash brush (default). flourish: a nib ornament between two brush strokes. tear: the brush torn across scanline slices. letterbox: a cinema band. */
  variant?: 'scale' | 'flourish' | 'tear' | 'letterbox';
  /** scale only. Default ["0","1","2","3","4","5 km"]. */
  ticks?: string[];
  /** letterbox only. */
  label?: string;
  timecode?: string;
  brush?: number;
}
export declare function Divider(props: DividerProps): React.ReactElement;

export interface LegendRow {
  id?: string | number;
  label: React.ReactNode;
  value: React.ReactNode;
  symbol?: 'route' | 'block' | 'contour' | 'hatch' | 'point' | 'boundary';
}
export interface LegendProps extends React.HTMLAttributes<HTMLElement> {
  rows: LegendRow[];
  /** Head text; null hides the head. Default "Legend". */
  title?: string | null;
  /** Right-hand note in the head, e.g. "1:25 000". */
  scale?: string;
  compact?: boolean;
}
export declare function Legend(props: LegendProps): React.ReactElement;

export interface UnchartedProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** hover: the hatch clears on hover or focus (text stays in the DOM). open: shown. never: no text rendered. */
  reveal?: 'hover' | 'open' | 'never';
  /** Length in characters for reveal="never". */
  length?: number;
  children?: React.ReactNode;
}
export declare function Uncharted(props: UnchartedProps): React.ReactElement;

export interface SignatureProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Default "國泰". Outlines ship for 國 泰 only (Yuji Syuku); any other character is skipped. */
  text?: string;
  /** A column, top to bottom (default), or a row. */
  vertical?: boolean;
  /** px across one character. Default 40; 24 is the floor. */
  size?: number;
  /** Brushes in once on mount (dur-sign, ten frames). */
  draw?: boolean;
  /** Accessible name. Default "Signature: <text>". */
  label?: string;
}
export declare function Signature(props: SignatureProps): React.ReactElement;

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** accent: the spine turns accent. One per view. */
  tone?: 'default' | 'accent';
  children: React.ReactNode;
}
export declare function Tag(props: TagProps): React.ReactElement;

export interface SignalProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** live: accent square that pings. idle: hollow. archived: struck through. */
  state?: 'live' | 'idle' | 'archived';
  children: React.ReactNode;
}
export declare function Signal(props: SignalProps): React.ReactElement;

export interface FolioProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Folio I, II… in the kicker; 01, 02… in the dial hub. */
  number?: number;
  title: React.ReactNode;
  /** Makes the whole leaf one link. */
  href?: string;
  /** Seeds the needle bearing and the ensō's turn. Default: the title. Use the repo name. */
  seed?: string;
  /** Default Ho Chi Minh City. */
  coords?: React.ReactNode;
  /** Usually a <Signal>. */
  signal?: React.ReactNode;
  /** Compact Legend rows. Two or three. */
  meta?: LegendRow[];
  tags?: string[];
  headingLevel?: 2 | 3 | 4;
  /** One or two sentences. */
  children?: React.ReactNode;
}
export declare function Folio(props: FolioProps): React.ReactElement;

export interface StrokeProps extends React.SVGAttributes<SVGSVGElement> {
  /** West (broad nib): swash, flourish. East (round brush): clerical, brush, enso. */
  variant?: 'swash' | 'flourish' | 'clerical' | 'brush' | 'enso';
  /** Which dry-brush path for variant="brush" (0 or 1). */
  brush?: number;
}
export declare function Stroke(props: StrokeProps): React.ReactElement;

export interface ContactProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Copied to the clipboard on click. */
  email: string;
  linkedin?: string;
  github?: string;
  /** Hide the address; the button reads "Copy email". */
  compact?: boolean;
}
export declare function Contact(props: ContactProps): React.ReactElement;

export interface TerrainProps extends React.HTMLAttributes<HTMLDivElement> {
  seed?: string;
  /** The thick West grid. Default true. */
  grid?: boolean;
  /** A–F / 1–4 refs on the grid. Default true. */
  refs?: boolean;
  /** Blurred ink mist. Default true. */
  wash?: boolean;
}
export declare function Terrain(props: TerrainProps): React.ReactElement;

export interface SleeveProps extends React.HTMLAttributes<HTMLElement> {
  src: string;
  alt: string;
  /** NN-001, in publishing order, never reused. */
  catalogue?: string;
  /** Bodoni title, two to four words. */
  title?: string;
  /** SIDE A · 05:12 */
  subtitle?: string;
  /** steel (John Wick) or sapphire (Blue Note). */
  grade?: 'steel' | 'sapphire';
  /** CSS aspect-ratio. Default "1 / 1". */
  aspect?: string;
  grain?: boolean;
}
export declare function Sleeve(props: SleeveProps): React.ReactElement;

export interface GrainProps extends React.HTMLAttributes<HTMLDivElement> {
  strength?: 'soft' | 'normal' | 'heavy';
  /** 12 fps flicker. Hero only. */
  animate?: boolean;
  /** Fixed over the whole page. The parent otherwise needs .nn-grainable (relative, overflow hidden). */
  fixed?: boolean;
}
export declare function Grain(props: GrainProps): React.ReactElement;

export type TerminalLine =
  | { cmd: string; prompt?: string }
  | { out: string }
  | { comment: string }
  | { key: string; value?: string };
export interface TerminalProps extends React.HTMLAttributes<HTMLElement> {
  /** Title bar text. Default "tyler@void: ~". */
  title?: string;
  lines: TerminalLine[];
  /** ASCII art printed left of the lines, neofetch style (hidden under 520px). */
  art?: string;
  /** A blinking caret on a last empty prompt. Default true. */
  caret?: boolean;
}
export declare function Terminal(props: TerminalProps): React.ReactElement;

export interface LogEntry {
  hash: string;
  /** Displayed date, e.g. "2026-01". */
  date: string;
  /** Machine date for <time>, if it differs. */
  dateTime?: string;
  message: React.ReactNode;
  /** e.g. "HEAD -> main", "tag: v1". */
  ref?: string;
  /** The current entry: ● in accent. */
  head?: boolean;
}
export interface LogProps extends React.OlHTMLAttributes<HTMLOListElement> { entries: LogEntry[] }
export declare function Log(props: LogProps): React.ReactElement;

export interface MastheadLink { label: string; href: string; current?: boolean; /** Grid ref, default A1, B2, … */ ref?: string }
export interface MastheadProps extends React.HTMLAttributes<HTMLElement> {
  brand?: React.ReactNode;
  handle?: string;
  href?: string;
  links: MastheadLink[];
  /** Contact in the top strip: click to copy, then straight links. */
  email?: string;
  linkedin?: string;
  github?: string;
  /** Default Ho Chi Minh City. Hidden under 720px. */
  coords?: React.ReactNode;
  /** IANA zone for the live clock. Default Asia/Ho_Chi_Minh. */
  timeZone?: string;
  clock?: boolean;
  sticky?: boolean;
}
export declare function Masthead(props: MastheadProps): React.ReactElement;

declare global {
  interface Window {
    NeoNoir: {
      glyphs: typeof glyphs; HCMC: typeof HCMC;
      Button: typeof Button; Sheet: typeof Sheet; Divider: typeof Divider; Masthead: typeof Masthead;
      Contact: typeof Contact; Stroke: typeof Stroke;
      Terrain: typeof Terrain; Folio: typeof Folio; Legend: typeof Legend; Uncharted: typeof Uncharted;
      Tag: typeof Tag; Signal: typeof Signal; Signature: typeof Signature; Sleeve: typeof Sleeve; Grain: typeof Grain;
      Terminal: typeof Terminal; Log: typeof Log;
    };
  }
}
