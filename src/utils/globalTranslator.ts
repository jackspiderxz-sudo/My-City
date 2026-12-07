import {INSTANT_UI_DICTIONARY} from '../data/worldLanguages';

const CACHE_PREFIX = 'dindigul_tx_cache_v1_';
const MAX_CACHE_ENTRIES_PER_LANG = 450;
const BATCH_SEPARATOR = '\n⟦DGSEP⟧\n';

const originalTextMap = new WeakMap<Text, string>();
const lastAppliedTextMap = new WeakMap<Text, string>();
const originalPlaceholderMap = new WeakMap<HTMLInputElement, string>();
const lastAppliedPlaceholderMap = new WeakMap<HTMLInputElement, string>();
const memoryCache = new Map<string, Map<string, string>>();
const inFlightRequests = new Map<string, Promise<string | null>>();

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'SVG',
  'CODE',
  'PRE',
  'CANVAS',
]);

function shouldSkipString(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length < 2) return true;
  // Pure numbers, punctuation, phone numbers, dates, and numeric codes
  if (/^[\d\s+\-().,/:·•→↗×|%]+$/.test(trimmed)) return true;
  // Official domains & brand acronyms that should remain untranslated
  if (/^(https?:\/\/)?[a-z0-9.-]+\.(gov\.in|nic\.in|org\.in|com|in)(\/\S*)?$/i.test(trimmed)) {
    return true;
  }
  if (
    trimmed === 'TN-57' ||
    trimmed === '24×7 SOS' ||
    trimmed === 'JK LABS TN 57' ||
    trimmed === '(JK RD INNOVATIONS)' ||
    trimmed === 'A-' ||
    trimmed === 'A' ||
    trimmed === 'A+'
  ) {
    return true;
  }
  return false;
}

function getLangCache(targetCode: string): Map<string, string> {
  let map = memoryCache.get(targetCode);
  if (!map) {
    map = new Map<string, string>();
    // Seed with built-in instant UI dictionary first
    const instant = INSTANT_UI_DICTIONARY[targetCode];
    if (instant) {
      for (const [k, v] of Object.entries(instant)) {
        map.set(k, v);
      }
    }
    // Hydrate from localStorage for offline/instant repeat visits
    try {
      const stored = localStorage.getItem(`${CACHE_PREFIX}${targetCode}`);
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, string>;
        for (const [k, v] of Object.entries(parsed)) {
          if (typeof v === 'string' && v.trim()) {
            map.set(k, v);
          }
        }
      }
    } catch {
      // Ignore storage read issues
    }
    memoryCache.set(targetCode, map);
  }
  return map;
}

function persistLangCache(targetCode: string): void {
  const map = memoryCache.get(targetCode);
  if (!map) return;
  try {
    const entries = Array.from(map.entries()).slice(-MAX_CACHE_ENTRIES_PER_LANG);
    localStorage.setItem(
      `${CACHE_PREFIX}${targetCode}`,
      JSON.stringify(Object.fromEntries(entries)),
    );
  } catch {
    // Ignore storage quota failures
  }
}

async function fetchSingleTranslation(
  text: string,
  targetCode: string,
): Promise<string | null> {
  const key = `${targetCode}::${text}`;
  const existing = inFlightRequests.get(key);
  if (existing) return existing;

  const task = (async () => {
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(targetCode)}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = (await res.json()) as unknown[];
      if (!Array.isArray(data) || !Array.isArray(data[0])) return null;
      const translated = (data[0] as unknown[])
        .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
        .join('')
        .trim();
      return translated || null;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(key);
    }
  })();

  inFlightRequests.set(key, task);
  return task;
}

async function fetchBatchTranslations(
  texts: string[],
  targetCode: string,
): Promise<Map<string, string>> {
  const results = new Map<string, string>();
  if (texts.length === 0) return results;

  // Group into URL-safe chunks (~1100 chars max per batch)
  const chunks: string[][] = [];
  let current: string[] = [];
  let currentLen = 0;

  for (const t of texts) {
    if (current.length >= 16 || currentLen + t.length > 1050) {
      if (current.length > 0) chunks.push(current);
      current = [t];
      currentLen = t.length;
    } else {
      current.push(t);
      currentLen += t.length + BATCH_SEPARATOR.length;
    }
  }
  if (current.length > 0) chunks.push(current);

  await Promise.all(
    chunks.map(async (chunk) => {
      if (chunk.length === 1) {
        const single = await fetchSingleTranslation(chunk[0], targetCode);
        if (single) results.set(chunk[0], single);
        return;
      }

      const joined = chunk.join(BATCH_SEPARATOR);
      const translatedJoined = await fetchSingleTranslation(joined, targetCode);
      if (translatedJoined) {
        const parts = translatedJoined
          .split(/\s*⟦\s*DGSEP\s*⟧\s*/g)
          .map((p) => p.trim());
        if (parts.length === chunk.length) {
          for (let i = 0; i < chunk.length; i += 1) {
            if (parts[i]) results.set(chunk[i], parts[i]);
          }
          return;
        }
      }

      // Clean fallback if separator got altered by a target language's script
      await Promise.all(
        chunk.map(async (item) => {
          const single = await fetchSingleTranslation(item, targetCode);
          if (single) results.set(item, single);
        }),
      );
    }),
  );

  return results;
}

function isProtectedElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (curr.getAttribute('data-no-translate') === 'true') return true;
    curr = curr.parentElement;
  }
  return false;
}

function collectTranslatableNodes(root: HTMLElement): {
  textNodes: {node: Text; source: string; leading: string; trailing: string}[];
  inputs: {input: HTMLInputElement; source: string}[];
} {
  const textNodes: {
    node: Text;
    source: string;
    leading: string;
    trailing: string;
  }[] = [];
  const inputs: {input: HTMLInputElement; source: string}[] = [];

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const parent = textNode.parentElement;
    if (parent && !isProtectedElement(parent)) {
      const liveValue = textNode.nodeValue ?? '';
      const lastApplied = lastAppliedTextMap.get(textNode);
      let source = originalTextMap.get(textNode);
      if (
        source === undefined ||
        (lastApplied !== undefined && liveValue !== lastApplied && liveValue !== source)
      ) {
        source = liveValue;
        if (!shouldSkipString(source)) {
          originalTextMap.set(textNode, source);
        } else {
          originalTextMap.delete(textNode);
        }
        lastAppliedTextMap.delete(textNode);
      }
      if (!shouldSkipString(source)) {
        const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(source);
        const leading = match?.[1] ?? '';
        const core = match?.[2] ?? source.trim();
        const trailing = match?.[3] ?? '';
        textNodes.push({node: textNode, source: core, leading, trailing});
      }
    }
    current = walker.nextNode();
  }

  root.querySelectorAll<HTMLInputElement>('input[placeholder]').forEach((input) => {
    if (isProtectedElement(input)) return;
    const livePlaceholder = input.placeholder;
    const lastApplied = lastAppliedPlaceholderMap.get(input);
    let source = originalPlaceholderMap.get(input);
    if (
      source === undefined ||
      (lastApplied !== undefined &&
        livePlaceholder !== lastApplied &&
        livePlaceholder !== source)
    ) {
      source = livePlaceholder;
      if (!shouldSkipString(source)) {
        originalPlaceholderMap.set(input, source);
      } else {
        originalPlaceholderMap.delete(input);
      }
      lastAppliedPlaceholderMap.delete(input);
    }
    if (source && !shouldSkipString(source)) {
      inputs.push({input, source: source.trim()});
    }
  });

  return {textNodes, inputs};
}

let activeRunToken = 0;

export function restoreOriginalDomText(root: HTMLElement): void {
  activeRunToken += 1;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const orig = originalTextMap.get(textNode);
    const lastApplied = lastAppliedTextMap.get(textNode);
    if (
      orig !== undefined &&
      lastApplied !== undefined &&
      textNode.nodeValue === lastApplied &&
      textNode.nodeValue !== orig
    ) {
      textNode.nodeValue = orig;
    }
    originalTextMap.delete(textNode);
    lastAppliedTextMap.delete(textNode);
    current = walker.nextNode();
  }

  root.querySelectorAll<HTMLInputElement>('input[placeholder]').forEach((input) => {
    const orig = originalPlaceholderMap.get(input);
    const lastApplied = lastAppliedPlaceholderMap.get(input);
    if (
      orig !== undefined &&
      lastApplied !== undefined &&
      input.placeholder === lastApplied &&
      input.placeholder !== orig
    ) {
      input.placeholder = orig;
    }
    originalPlaceholderMap.delete(input);
    lastAppliedPlaceholderMap.delete(input);
  });
}

export async function applyDomTranslation(
  root: HTMLElement,
  targetCode: string,
  onStatusChange?: (translating: boolean) => void,
): Promise<void> {
  const runToken = ++activeRunToken;
  const cache = getLangCache(targetCode);
  const {textNodes, inputs} = collectTranslatableNodes(root);

  const missingSet = new Set<string>();

  // Pass 1: Apply all instantly cached / built-in dictionary translations in 0ms
  for (const item of textNodes) {
    const cached = cache.get(item.source);
    if (cached) {
      const nextVal = `${item.leading}${cached}${item.trailing}`;
      if (item.node.nodeValue !== nextVal) {
        item.node.nodeValue = nextVal;
      }
      lastAppliedTextMap.set(item.node, nextVal);
    } else {
      missingSet.add(item.source);
    }
  }

  for (const item of inputs) {
    const cached = cache.get(item.source);
    if (cached) {
      if (item.input.placeholder !== cached) {
        item.input.placeholder = cached;
      }
      lastAppliedPlaceholderMap.set(item.input, cached);
    } else {
      missingSet.add(item.source);
    }
  }

  if (missingSet.size === 0) {
    onStatusChange?.(false);
    return;
  }

  onStatusChange?.(true);
  const fetched = await fetchBatchTranslations(Array.from(missingSet), targetCode);

  if (fetched.size > 0) {
    for (const [src, dst] of fetched.entries()) {
      cache.set(src, dst);
    }
    persistLangCache(targetCode);
  }

  // Abort DOM write if user switched languages mid-flight
  if (runToken !== activeRunToken) return;

  // Pass 2: Apply newly fetched translations cleanly to live Text nodes
  for (const item of textNodes) {
    if (!item.node.isConnected) continue;
    const translated = cache.get(item.source);
    if (translated) {
      const nextVal = `${item.leading}${translated}${item.trailing}`;
      if (item.node.nodeValue !== nextVal) {
        item.node.nodeValue = nextVal;
      }
      lastAppliedTextMap.set(item.node, nextVal);
    }
  }

  for (const item of inputs) {
    if (!item.input.isConnected) continue;
    const translated = cache.get(item.source);
    if (translated) {
      if (item.input.placeholder !== translated) {
        item.input.placeholder = translated;
      }
      lastAppliedPlaceholderMap.set(item.input, translated);
    }
  }

  onStatusChange?.(false);
}
