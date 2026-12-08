<script setup lang="ts">
// A row of technologies as bare icons: brand logos where one exists, a Lucide icon for concepts ("Distributed
// systems"). The name is in a hover/focus tooltip and for screen readers; print shows it next to the icon.
// Anything with neither falls back to plain text, so a new stack entry never breaks the page.
import { techIcon, techConcept, techHoverColor } from "~/utils/techIcons";

const props = defineProps<{ items: string[]; size?: "sm" | "lg" }>();

// resolveComponent needs literal names; keep in sync with CONCEPTS in utils/techIcons.ts
const LUCIDE: Record<string, ReturnType<typeof resolveComponent>> = {
  Ship: resolveComponent("IconShip"),
  Layers: resolveComponent("IconLayers"),
  Network: resolveComponent("IconNetwork"),
  Boxes: resolveComponent("IconBoxes"),
  Infinity: resolveComponent("IconInfinity"),
  Braces: resolveComponent("IconBraces"),
  Zap: resolveComponent("IconZap"),
  Drama: resolveComponent("IconDrama"),
  Cable: resolveComponent("IconCable"),
};

const entries = computed(() => {
  const seen = new Set<string>();
  return props.items
    .map((name) => {
      let icon = techIcon(name);
      // the same logo twice in one row reads as a glitch: repeats fall through to the concept icon / text
      if (icon && seen.has(icon.slug)) icon = undefined;
      if (icon) seen.add(icon.slug);
      const concept = icon ? undefined : LUCIDE[techConcept(name) ?? ""];
      return { name, icon, concept, hover: icon ? techHoverColor(icon) : undefined };
    })
    // logos, then concept icons, then any text, so the icons read as one row
    .sort((a, b) => rank(a) - rank(b));
});
const rank = (e: { icon?: unknown; concept?: unknown }) => (e.icon ? 0 : e.concept ? 1 : 2);
</script>

<template>
  <ul class="tech-list" :class="size ?? 'sm'">
    <li
      v-for="e in entries" :key="e.name" :class="e.icon || e.concept ? 'logo' : 'word'"
      :data-label="e.icon || e.concept ? e.name : undefined" :tabindex="e.icon || e.concept ? 0 : undefined"
      :style="e.hover ? { '--brand': e.hover } : undefined"
    >
      <svg v-if="e.icon" :viewBox="e.icon.viewBox ?? '0 0 24 24'" :class="{ wide: e.icon.viewBox }" aria-hidden="true"><path :d="e.icon.path" fill="currentColor" /></svg>
      <component :is="e.concept" v-else-if="e.concept" class="concept" aria-hidden="true" :stroke-width="1.75" />
      <span class="name">{{ e.name }}</span>
    </li>
  </ul>
</template>

<style scoped>
.tech-list { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; }
.lg { gap: 14px 24px; }

.logo { position: relative; display: inline-flex; color: var(--icon, var(--text-2)); outline: none; transition: color 0.2s, transform 0.2s var(--ease-out); }
.logo svg { width: 22px; height: 22px; }
.lg .logo svg { width: 32px; height: 32px; }
/* concept icons are outlines: a touch smaller so they sit level with the solid logos */
.logo svg.concept { width: 21px; height: 21px; }
.lg .logo svg.concept { width: 30px; height: 30px; }
/* wordmarks: shorter than the square logos so they carry about the same visual weight */
.logo svg.wide { width: auto; height: 16px; }
.lg .logo svg.wide { width: auto; height: 23px; }
.logo:hover, .logo:focus-visible { color: var(--brand, var(--cyan)); transform: translateY(-2px); }
/* name is for screen readers (and print); sighted users get the tooltip */
.logo .name { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.logo::after {
  content: attr(data-label); position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translate(-50%, 4px);
  padding: 4px 8px; border-radius: 6px; white-space: nowrap; pointer-events: none; opacity: 0; z-index: 5;
  font-family: var(--font-mono); font-size: 11px; color: var(--text); background: var(--bg-2); border: 1px solid var(--border-strong);
  transition: opacity 0.15s, transform 0.15s;
}
.logo:hover::after, .logo:focus-visible::after { opacity: 1; transform: translate(-50%, 0); }

.word { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
.lg .word { font-size: 13px; }

@media print {
  .tech-list { gap: 2px 10px; }
  .logo { color: #333; gap: 3px; align-items: center; }
  .logo svg, .lg .logo svg { width: 10px; height: 10px; }
  .logo svg.wide, .lg .logo svg.wide { width: auto; height: 8px; }
  .logo .name { position: static; width: auto; height: auto; clip: auto; }
  .logo .name, .word { font-family: var(--font-mono); font-size: 9px; color: #333; }
  .logo::after { display: none; }
}
</style>
