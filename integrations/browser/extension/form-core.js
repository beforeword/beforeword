'use strict';

/* Local inspection of one supplied string. No DOM, model, network or storage.
 * Limits/offsets use UTF-16 code units; segments use the runtime's Unicode
 * grapheme segmentation. Inspection does not trim, normalize or repair text.
 * A kind is a mechanical character category, not a reading of the writing.
 */
(function exposeBeforewordFormCore(root) {
  const MAX_CHARS = 12000;
  const ONLY_WHITESPACE = /^\p{White_Space}+$/u;
  const ONLY_SPACES = /^\p{Zs}+$/u;
  const LINE_BREAK = /^(?:\r\n|[\n\r\u000B\u000C\u0085\u2028\u2029])$/u;
  const ONLY_CONTROLS = /^[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}]+$/u;

  function fail(code) {
    const error = new Error(code);
    error.code = code;
    throw error;
  }

  function validate(text) {
    if (typeof text !== 'string') fail('INVALID_INPUT');
    if (text.length > MAX_CHARS) fail('INPUT_TOO_LONG');
    // Format controls (e.g. bidi marks, ZWSP, BOM) are not White_Space. They
    // remain inspectable even when the string contains only such controls.
    if (!text.length || ONLY_WHITESPACE.test(text)) fail('EMPTY_INPUT');
    return text;
  }

  function kind(text) {
    if (LINE_BREAK.test(text)) return 'linebreak';
    if (text === '\t') return 'tab';
    if (ONLY_SPACES.test(text)) return 'space';
    if (ONLY_CONTROLS.test(text)) return 'control';
    // The remaining clusters are classified "visible" for the UI. This name
    // does not guarantee glyph visibility in a particular font or browser.
    // A standalone combining mark is retained, not rewritten as a letter.
    return 'visible';
  }

  const unsupported = () => ({ supported: false, segments: [], count: null });

  function inspect(text) {
    validate(text);
    if (typeof root.Intl?.Segmenter !== 'function') return unsupported();
    try {
      const segmenter = new root.Intl.Segmenter(undefined, { granularity: 'grapheme' });
      const segments = [];
      let nextOffset = 0;
      for (const part of segmenter.segment(text)) {
        // Do not silently accept a partial or altered result from an unsupported
        // implementation. The caller can still present validate(text) exactly.
        if (!part || typeof part.segment !== 'string' || !part.segment.length ||
          part.index !== nextOffset || part.segment !== text.slice(nextOffset, nextOffset + part.segment.length)) return unsupported();
        const start = nextOffset;
        const end = start + part.segment.length;
        if (end > text.length) return unsupported();
        segments.push({ text: part.segment, start, end, kind: kind(part.segment) });
        nextOffset = end;
      }
      if (nextOffset !== text.length) return unsupported();
      return { supported: true, segments, count: segments.length };
    } catch {
      // No Array.from / code-point / regex fallback: those could split a
      // combining sequence or emoji ZWJ cluster. The original is still usable.
      return unsupported();
    }
  }

  // A textarea exposes LF for CR, CRLF and LF. Use the browser's actual edit
  // and preserve the exact UTF-16 slices on either side of it. A pre-edit
  // selection disambiguates adjacent identical lines and repeated blank lines.
  const display = text => text.replace(/\r\n?/g, '\n');
  function rawOffset(text, offset) {
    let index = 0;
    while (offset-- > 0 && index < text.length) {
      index += text[index] === '\r' && text[index + 1] === '\n' ? 2 : 1;
    }
    return index;
  }

  function reconcileEdit(raw, visible, type, range, paste) {
    if (!raw.includes('\r') && !paste?.includes('\r')) return visible;
    const prior = display(raw);
    let start = range?.start, end = range?.end;
    const delta = visible.length - prior.length;
    if (Number.isInteger(start) && start === end && delta < 0 && type?.startsWith('delete')) {
      if (type.endsWith('Backward')) start += delta;
      else if (type.endsWith('Forward')) end -= delta;
    }
    // Use a range only if both sides agree with the browser's final value.
    // Composition, autocorrect and drop can replace a different span.
    if (!(Number.isInteger(start) && Number.isInteger(end) &&
          start >= 0 && start <= end && end <= prior.length && start <= end + delta &&
          visible.startsWith(prior.slice(0, start)) && visible.endsWith(prior.slice(end)))) {
      if (prior === visible) return type ? raw : visible;
      start = 0;
      while (start < prior.length && prior[start] === visible[start]) start++;
      end = prior.length;
      while (end > start && end + delta > start && prior[end - 1] === visible[end + delta - 1]) end--;
    }
    const inserted = visible.slice(start, end + delta);
    const middle = paste != null && display(paste) === inserted ? paste : inserted;
    // Removing a separator may put a lone CR directly before a lone LF.
    // Keep both visible newlines, without changing any other boundary.
    const join = (left, right) => left.endsWith('\r') && right.startsWith('\n')
      ? left + '\n' + right : left + right;
    const prefix = raw.slice(0, rawOffset(raw, start));
    const suffix = raw.slice(rawOffset(raw, end));
    return join(join(prefix, middle), suffix);
  }

  const api = Object.freeze({ MAX_CHARS, validate, inspect, reconcileEdit });
  root.BeforewordFormCore = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(globalThis);
