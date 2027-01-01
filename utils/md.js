import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

/** tags whose text is not content */
const NOISE = "script,style,noscript,template,title,link,meta";
/** children that only render properly inside a table */
const PART = "td,th,tr,thead,tbody,tfoot,caption";
/** elements whose URL attribute is worth resolving */
const URLED = "img[src],a[href]";

const opts = { headingStyle: "atx", codeBlockStyle: "fenced" };
const td = new TurndownService(opts);
td.use(gfm);

const { every } = Array.prototype;
const firstTbody = (el) =>
  el?.nodeName === "TBODY" &&
  (!el.previousSibling ||
    (el.previousSibling.nodeName === "THEAD" && /^\s*$/.test(el.previousSibling.textContent)));

/** mirrors turndown-plugin-gfm's own check, so we only step in where it would not */
const heading = (tr) => {
  const p = tr?.parentNode;
  return (
    p?.nodeName === "THEAD" ||
    (!!tr &&
      p?.firstChild === tr &&
      (p.nodeName === "TABLE" || firstTbody(p)) &&
      every.call(tr.childNodes, (n) => n.nodeName === "TH"))
  );
};

// gfm keeps any table whose first row is not a heading row as raw HTML, and throws
// outright on a table with no rows. Promote the first row to a heading row, then
// re-render so gfm sees the table the way it expects.
td.addRule("table", {
  filter: (n) => n.nodeName === "TABLE" && !heading(n.rows[0]),
  replacement: (_, n) => {
    if (!n.rows.length) return n.caption ? `\n\n${n.caption.textContent}\n\n` : "";
    const clone = n.cloneNode(true);
    const row = clone.createTHead().insertRow();
    [].map.call(clone.rows[1].cells, (cell) =>
      row.append(Object.assign(document.createElement("th"), { innerHTML: cell.innerHTML })),
    );
    clone.deleteRow(1);
    return `\n\n${td.turndown(clone.outerHTML)}\n\n`;
  },
});

/** clone, pulling open shadow roots into the tree so web components survive
 * @param {Node} src @returns {Node} */
const mirror = (src) => {
  if (src.nodeType !== 1) return src.cloneNode(true);
  const out = src.cloneNode(false);
  const kids = src.shadowRoot ? [...src.shadowRoot.childNodes, ...src.childNodes] : src.childNodes;
  [].map.call(kids, (n) => out.append(mirror(n)));
  return out;
};

/** resolve an attribute of each node against the document base
 * @param {string} base @returns {(n: Element) => void} */
const absolute = (base) => (n) => {
  const attr = n.nodeName === "IMG" ? "src" : "href";
  const url = URL.parse(n.getAttribute(attr), base);
  if (url) n.setAttribute(attr, url.href);
};

/** @param {Element} el @returns {string} */
const convert = (el) => {
  const clone = mirror(el);
  [].map.call(clone.querySelectorAll(NOISE), (n) => n.remove());
  // include the picked node itself: querySelectorAll only walks descendants
  const urls = clone.matches(URLED)
    ? [clone, ...clone.querySelectorAll(URLED)]
    : clone.querySelectorAll(URLED);
  [].map.call(urls, absolute(el.baseURI));
  // serialize so the picked element's own rule fires: turndown processes a root's
  // children, so handing it the node itself would skip the node's own rule
  return td.turndown(clone.outerHTML).trim();
};

/** @param {string} text */
const legacy = (text) => {
  const ta = Object.assign(document.createElement("textarea"), {
    value: text,
    style: "position:fixed;opacity:0",
  });
  document.body.append(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok;
};

/** Copy text, using the async clipboard API where it exists and execCommand otherwise.
 * @param {string} text @returns {Promise<boolean>} */
export const copy = async (text) => {
  const p = navigator.clipboard?.writeText(text);
  return p
    ? p.then(
        () => true,
        () => legacy(text),
      )
    : legacy(text);
};

/** Convert a picked element to Markdown. Table parts resolve to their table.
 * @param {Element} el @returns {string} */
export const toMd = (el) => convert(el.matches(PART) ? (el.closest("table") ?? el) : el);
