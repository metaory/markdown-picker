import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const td = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
});
td.use(gfm);

/** @param {Element} el */
export const toMd = (el) => td.turndown(el.outerHTML);
