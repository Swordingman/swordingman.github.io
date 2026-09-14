<script setup lang="ts">
/**
 * Evolution (spec §2.4).
 *
 * The site's differentiator: the same mechanic intent, implemented twice in
 * two engines. Three real code pairs plus a six-dimension overview table.
 */
import SectionShell from "./SectionShell.vue";
import CodeCompare from "./CodeCompare.vue";
import { comparisons, evolutionRows } from "../data/evolution";
</script>

<template>
  <SectionShell
    id="evolution"
    index="02"
    label="Evolution"
    title="同一个设计，两代引擎"
    intro="这不是「Java 换成了 C#」。同一个机制意图，在两代引擎里要用完全不同的方式实现——而这件事本身，才是这里想说的。"
    tone="alt"
  >
    <div class="evo">
      <table class="evo__table">
        <caption class="u-visually-hidden">
          杀戮尖塔 1 与杀戮尖塔 2 的六个实现维度对照
        </caption>
        <thead>
          <tr>
            <th scope="col">维度</th>
            <th scope="col">杀戮尖塔 1</th>
            <th scope="col">杀戮尖塔 2</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in evolutionRows" :key="row.dimension">
            <th scope="row">{{ row.dimension }}</th>
            <td>{{ row.sts1 }}</td>
            <td>{{ row.sts2 }}</td>
          </tr>
        </tbody>
      </table>

      <CodeCompare :items="comparisons" />

      <p class="evo__closing">
        从往一个封死的游戏里塞东西，到在一个开放的模型系统上构建内容，并自己解决它带来的新问题。
      </p>
    </div>
  </SectionShell>
</template>

<style scoped>
/* --- Overview table: rules only, no outer frame ------------------------- */
.evo__table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.evo__table th,
.evo__table td {
  padding: var(--space-3) var(--space-4) var(--space-3) 0;
  border-bottom: 1px solid var(--rule);
  vertical-align: top;
  font-size: var(--fs-small);
}

.evo__table thead th {
  border-bottom: 1px solid var(--rule-strong);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  font-weight: 400;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
}

.evo__table tbody th {
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
}

.evo__table td {
  color: var(--ink-muted);
}

.evo__closing {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--rule-strong);
  max-width: var(--measure);
  color: var(--ink);
}

/* --- Mobile: stack each dimension into its own block -------------------- */
@media (max-width: 767px) {
  .evo__table,
  .evo__table tbody,
  .evo__table tr,
  .evo__table th,
  .evo__table td {
    display: block;
    width: 100%;
  }

  .evo__table thead {
    display: none;
  }

  .evo__table tr {
    padding: var(--space-4) 0;
    border-bottom: 1px solid var(--rule);
  }

  .evo__table tbody th {
    padding: 0 0 var(--space-2);
    border: 0;
    font-size: var(--fs-body);
  }

  .evo__table td {
    padding: 0;
    border: 0;
    display: grid;
    grid-template-columns: 5.5em minmax(0, 1fr);
    gap: var(--space-3);
  }

  /* Re-introduce the column labels that the header row lost. */
  .evo__table td::before {
    font-family: var(--font-mono);
    font-size: var(--fs-tiny);
    color: var(--ink-faint);
  }

  .evo__table td:nth-of-type(1)::before {
    content: "尖塔 1";
  }

  .evo__table td:nth-of-type(2)::before {
    content: "尖塔 2";
  }
}
</style>
