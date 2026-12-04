/**
 * Where the reader's eye is: a fraction of the viewport height. The table of
 * contents and the scrollytelling steps both use it, so the section marked
 * "On this page" is always the one that holds the active step.
 */
export const READING_LINE = 0.5

/** The reading line in viewport pixels. */
export function readingLineY(): number {
  return window.innerHeight * READING_LINE
}
