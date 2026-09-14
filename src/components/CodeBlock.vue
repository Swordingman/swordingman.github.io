<script setup lang="ts">
/**
 * Code block (spec §2.9, §4.3).
 *
 * Highlighting is intentionally minimal: comments and string literals only.
 * No highlighter library is pulled in (spec §8 technical-stack decision), and
 * no HTML is injected — the code is tokenised into text nodes, so a snippet
 * can never inject markup.
 */
import { computed } from "vue";

const props = defineProps<{ file: string; path: string; code: string }>();

type Token = { text: string; kind: "plain" | "comment" | "string" };

/**
 * Split source into plain / comment / string runs.
 *
 * Line comments: `//`, `///`, `/* ... *&#47;`. String literals: `"` and `'`,
 * plus the interpolated `$"` form used in the C# excerpts (treated as an
 * ordinary string, which is close enough for display).
 */
function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let buf = "";
  let i = 0;

  const flush = () => {
    if (buf) {
      out.push({ text: buf, kind: "plain" });
      buf = "";
    }
  };

  while (i < src.length) {
    const c = src[i];
    const next = src[i + 1];

    // Line comment
    if (c === "/" && next === "/") {
      flush();
      let j = i;
      while (j < src.length && src[j] !== "\n") j++;
      out.push({ text: src.slice(i, j), kind: "comment" });
      i = j;
      continue;
    }

    // Block comment
    if (c === "/" && next === "*") {
      flush();
      const end = src.indexOf("*/", i + 2);
      const j = end === -1 ? src.length : end + 2;
      out.push({ text: src.slice(i, j), kind: "comment" });
      i = j;
      continue;
    }

    // String literal (single or double quoted), allowing an interpolator
    // prefix character such as `$"`.
    if (c === '"' || c === "'") {
      flush();
      const quote = c;
      let j = i + 1;
      while (j < src.length) {
        if (src[j] === "\\") {
          j += 2;
          continue;
        }
        if (src[j] === quote) {
          j++;
          break;
        }
        if (src[j] === "\n") break; // unterminated on this line
        j++;
      }
      out.push({ text: src.slice(i, j), kind: "string" });
      i = j;
      continue;
    }

    buf += c;
    i++;
  }

  flush();
  return out;
}

const tokens = computed(() => tokenize(props.code));
const lineCount = computed(() => props.code.split("\n").length);
</script>

<template>
  <figure class="code">
    <figcaption class="code__cap">
      <span class="code__file">{{ file }}</span>
      <span class="code__path u-break">{{ path }}</span>
    </figcaption>

    <!-- Focusable so it can be scrolled with the keyboard (spec §5.4). -->
    <pre
      class="code__body"
      tabindex="0"
      role="region"
      :aria-label="`代码片段：${file}，共 ${lineCount} 行`"
    ><code><span
        v-for="(tok, i) in tokens"
        :key="i"
        :class="tok.kind === 'plain' ? undefined : `tok tok--${tok.kind}`"
      >{{ tok.text }}</span></code></pre>
  </figure>
</template>

<style scoped>
.code {
  margin: 0;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-2);
  background: var(--paper-inset);
  /* Pressed into the sheet rather than floating above it. */
  box-shadow: var(--shadow-press);
  overflow: hidden;
}

.code__cap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2) var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--rule);
}

.code__file {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink);
}

.code__path {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.code__body {
  margin: 0;
  padding: var(--space-4);
  /* Long lines scroll rather than wrap — wrapping destroys code readability. */
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.7;
  color: var(--ink);
  tab-size: 2;
}

.code__body code {
  font-family: inherit;
}

.tok--comment {
  color: var(--ink-faint);
}

.tok--string {
  color: var(--seal);
}
</style>
