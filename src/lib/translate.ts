import { LATE_PHRASES } from "./phrases";

/**
 * The seven languages use Google Translate, as on the current site, but without its toolbar.
 * Nothing is requested from Google until a visitor picks another language.
 */
const SCRIPT = "https://translate.google.com/translate_a/element.js?cb=pharindTranslate";

declare global {
  interface Window {
    pharindTranslate?: () => void;
    google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } };
  }
}

export function currentLanguage() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "en";
}

export function setLanguage(code: string) {
  const root = location.hostname.split(".").slice(-2).join(".");
  const domains = ["", `;domain=${location.hostname}`, `;domain=.${root}`];
  for (const d of domains) document.cookie = `googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT${d}`;
  if (code !== "en") document.cookie = `googtrans=/en/${code};path=/`;
  location.reload();
}

/** Runs once per page load, only when a language other than English is chosen. */
export function startTranslation() {
  if (window.pharindTranslate) return;
  // Google swaps text nodes for its own elements. Make React tolerant of nodes that have moved.
  const { removeChild, insertBefore } = Node.prototype;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      child.parentNode?.removeChild(child);
      return child;
    }
    return removeChild.call(this, child) as T;
  };
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return this.appendChild(node);
    return insertBefore.call(this, node, ref) as T;
  };
  // Load each page fresh while translated, so new text is always picked up.
  document.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.origin !== location.origin || a.target || a.hash) return;
      e.preventDefault();
      e.stopPropagation();
      location.assign(a.href);
    },
    true,
  );
  translateLateText();
  const holder = document.createElement("div");
  holder.id = "google_translate_element";
  document.body.append(holder);
  window.pharindTranslate = () => {
    new window.google!.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, holder.id);
  };
  const s = document.createElement("script");
  s.src = SCRIPT;
  s.async = true;
  document.body.append(s);
}

/**
 * Google goes over the page once. Text that arrives later, such as the next product in the display or an error under
 * a field, would stay in English. So those lines also sit in a hidden list that Google translates with the page, and
 * each one is swapped for its translation as it arrives, before it is painted.
 */
function translateLateText() {
  const list = document.createElement("div");
  // Not display: none, because Google skips that.
  list.style.cssText = "position:fixed;top:0;left:0;visibility:hidden";
  const book = new Map<string, HTMLElement>();
  for (const line of new Set(LATE_PHRASES)) {
    const item = document.createElement("p");
    item.textContent = line;
    list.append(item);
    book.set(line, item);
  }
  document.body.append(list);

  const done = new WeakSet<Element>();
  const swap = (node: Text) => {
    const english = node.data.trim();
    const translated = book.get(english)?.textContent;
    if (!translated || translated === english) return;
    const box = node.parentElement;
    if (!box || list.contains(box) || (!done.has(box) && box.closest("[translate=no]"))) return;
    done.add(box);
    box.translate = false; // so Google does not translate it a second time
    node.data = node.data.replace(english, () => translated);
  };
  const visit = (root: Node) => {
    if (root instanceof Text) return swap(root);
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) swap(walk.currentNode as Text);
  };

  new MutationObserver((changes) => {
    for (const c of changes) {
      if (c.type === "characterData") swap(c.target as Text);
      else c.addedNodes.forEach(visit);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
  // Lines that arrived while Google was still working.
  let timer = 0;
  new MutationObserver(() => {
    clearTimeout(timer);
    timer = window.setTimeout(() => visit(document.body), 300);
  }).observe(list, { subtree: true, childList: true, characterData: true });
}
