<script setup lang="ts">
/**
 * Evolution & Tooling.
 *
 * Shows the STS1 → STS2 architectural shift (table + real Java vs C# code
 * comparisons) plus the self-built Python .NET API Diff static analysis
 * toolchain (`_apidiff`) created to survive frequent upstream STS2 updates.
 */
import SectionShell from "./SectionShell.vue";
import CodeCompare from "./CodeCompare.vue";
import CodeBlock from "./CodeBlock.vue";
import { apiDiffTooling, comparisons, evolutionRows } from "../data/evolution";
</script>

<template>
  <SectionShell
    id="evolution"
    index="02"
    label="Evolution & Tooling"
    title="两代引擎演进与自研工具链"
    intro="这不是「Java 换成了 C#」。同一个机制意图，在两代引擎里要用完全不同的方式实现；而当游戏版本频繁迭代、双分支并行时，则需要自己写工具来提前定位接口断裂点。"
    tone="alt"
  >
    <div class="evo">
      <table class="evo__table">
        <caption class="u-visually-hidden">
          杀戮尖塔 1 与杀戮尖塔 2 的七个实现维度对照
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

      <section class="tooling" aria-labelledby="tooling-heading">
        <div class="tooling__head">
          <div>
            <p class="u-label tooling__eyebrow">{{ apiDiffTooling.period }} · {{ apiDiffTooling.stack }}</p>
            <h3 id="tooling-heading" class="tooling__title">{{ apiDiffTooling.title }}</h3>
          </div>
        </div>

        <p class="tooling__summary">{{ apiDiffTooling.summary }}</p>

        <div class="tooling__grid">
          <ul class="tooling__modules" role="list">
            <li v-for="mod in apiDiffTooling.modules" :key="mod.script" class="tooling__mod">
              <p class="tooling__script u-mono">{{ mod.script }}</p>
              <p class="tooling__role">{{ mod.role }}</p>
              <p class="tooling__detail">{{ mod.detail }}</p>
            </li>
          </ul>

          <div class="tooling__code">
            <CodeBlock
              :file="apiDiffTooling.excerpt.file"
              :path="apiDiffTooling.excerpt.path"
              :code="apiDiffTooling.excerpt.code"
            />
            <p class="tooling__note">{{ apiDiffTooling.excerpt.note }}</p>
          </div>
        </div>
      </section>

      <p class="evo__closing">
        从往一个封死的游戏里塞补丁，到在开放模型系统上构建多角色框架，再到用离线静态分析工具守住跨版本兼容性。
      </p>
    </div>
  </SectionShell>
</template>

<style scoped>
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

/* --- Tooling subsection ------------------------------------------------- */
.tooling {
  margin-top: var(--space-8);
  padding-top: var(--space-7);
  border-top: 1px solid var(--rule-strong);
}

.tooling__eyebrow {
  color: var(--bronze);
  margin-bottom: var(--space-2);
}

.tooling__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h2);
  font-weight: 600;
  color: var(--ink);
}

.tooling__summary {
  margin-top: var(--space-3);
  max-width: 44em;
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.tooling__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
  margin-top: var(--space-6);
}

.tooling__modules {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
}

.tooling__mod {
  padding: var(--space-4);
  background: var(--paper-raised);
  border: 1px solid var(--rule);
  border-left: 2px solid var(--bronze);
  border-radius: var(--radius-2);
}

.tooling__script {
  color: var(--state-code);
  font-size: var(--fs-tiny);
}

.tooling__role {
  margin-top: var(--space-1);
  font-weight: 600;
  color: var(--ink);
  font-size: var(--fs-small);
}

.tooling__detail {
  margin-top: var(--space-1);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.tooling__note {
  margin-top: var(--space-3);
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
  line-height: 1.7;
}

.evo__closing {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--rule-strong);
  max-width: var(--measure);
  color: var(--ink);
}

@media (min-width: 1024px) {
  .tooling__grid {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    align-items: start;
  }
}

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
