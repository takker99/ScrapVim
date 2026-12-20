export {
  caret,
  cursor,
  editor,
  getCharDOM,
  getLines,
  getText,
  insertLine,
  openInTheSameTab,
  replaceLines,
  textInput,
  useStatusBar,
} from "jsr:@cosense/std@0.33.0/browser/dom";
export type { CaretInfo } from "jsr:@cosense/std@0.33.0/browser/dom";
export { getIndentLineCount } from "jsr:@cosense/std@0.33.0/text";
export { encodeTitleURI, toTitleLc } from "jsr:@cosense/std@0.33.0/title";

/** ミリ秒単位で待つ */
export const sleep = (milliseconds: number): Promise<void> =>
  new Promise<void>((resolve) => setTimeout(() => resolve(), milliseconds));
