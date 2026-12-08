<script setup lang="ts">
// Project index: one card per project. Projects with a showcase section on this page scroll down to it;
// the rest link out. This is the nav's "Work" target, so the menu doesn't have to list every project.
interface Project {
  name: string;
  kind: string;
  blurb: string;
  stack: string[];
  color: "cyan" | "mint" | "gold" | "violet" | "pink";
  /** in-page showcase section id */
  anchor?: string;
  live?: string;
  repo?: string;
  isNew?: boolean;
}

const PROJECTS: Project[] = [
  {
    name: "Claude Activity Map",
    kind: "Data viz · open source",
    blurb: "A heatmap of when you talk to Claude: drop in your history and see every message hour by hour, with your git commits alongside. Runs entirely in the browser.",
    stack: ["Vanilla JS", "WebGL", "Canvas"],
    color: "pink",
    live: "https://piijt.github.io/claude-activity-map/",
    repo: "https://github.com/piijt/claude-activity-map",
    isNew: true,
  },
  {
    name: "Trade-Raid",
    kind: "Marketplace · solo-built",
    blurb: "Trade CS2, DOTA2, RUST and TF2 skins for World of Warcraft gold. Storefront, API, Steam trading bots and pricing engine.",
    stack: ["Node.js", "MongoDB", "WebSocket", "Stripe"],
    color: "gold",
    anchor: "trade-raid",
    live: "https://trade-raid.com",
  },
  {
    name: "flow",
    kind: "Self-hosted music",
    blurb: "Search YouTube or import a Spotify playlist and play it all from your phone with the screen off.",
    stack: ["Nuxt 4", "FastAPI", "yt-dlp", "MongoDB"],
    color: "mint",
    anchor: "flow",
  },
  {
    name: "Snapshot",
    kind: "Multi-tenant SaaS",
    blurb: "Point it at MySQL, Postgres or MongoDB, save a query, and every run becomes a versioned, diffable snapshot.",
    stack: ["TypeScript", "Multi-tenant", "Stripe"],
    color: "violet",
    anchor: "snapshot",
  },
];

const NAV_OFFSET = 80;
function jump(id: string, e: MouseEvent) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, behavior: "smooth" });
  history.pushState(history.state, "", `#${id}`);
}
</script>

<template>
  <section id="work" class="work">
    <div class="v2-container">
      <p v-reveal class="v2-eyebrow">Selected work</p>
      <h2 v-reveal="80" class="v2-h2">Things I've <span class="v2-grad">built.</span></h2>
      <ul class="grid">
        <li v-for="(p, i) in PROJECTS" :key="p.name" v-reveal="i * 70" class="card" :class="p.color">
          <div class="top">
            <span class="kind">{{ p.kind }}</span>
            <span v-if="p.isNew" class="new">new</span>
          </div>
          <h3>{{ p.name }}</h3>
          <p class="blurb">{{ p.blurb }}</p>
          <div class="stack"><span v-for="s in p.stack" :key="s">{{ s }}</span></div>
          <div class="links">
            <a v-if="p.anchor" :href="`#${p.anchor}`" class="primary" @click="jump(p.anchor, $event)">See the showcase ↓</a>
            <a v-if="p.live" :href="p.live" target="_blank" rel="noopener" :class="{ primary: !p.anchor }">
              {{ p.anchor ? "Visit" : "Try it" }} ↗
            </a>
            <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener">Source ↗</a>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.work { padding: clamp(80px, 12vw, 160px) 0; }
.grid { list-style: none; padding: 0; margin: 40px 0 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.card {
  position: relative; display: flex; flex-direction: column; gap: 12px; padding: 24px; overflow: hidden;
  border-radius: var(--radius-lg); background: var(--surface); border: 1px solid var(--border);
  transition: border-color 0.3s, background 0.3s, transform 0.3s var(--ease-out);
}
.card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 3px; background: var(--c); opacity: 0.85; }
.card::after {
  content: ""; position: absolute; inset: auto -40% -60% auto; width: 80%; aspect-ratio: 1; border-radius: 50%; pointer-events: none;
  background: radial-gradient(circle, color-mix(in srgb, var(--c) 18%, transparent), transparent 65%); opacity: 0; transition: opacity 0.4s;
}
.card:hover { border-color: var(--border-strong); background: var(--surface-2); transform: translateY(-3px); }
.card:hover::after { opacity: 1; }
.card.cyan { --c: var(--cyan); } .card.mint { --c: var(--mint); } .card.gold { --c: var(--gold); }
.card.violet { --c: var(--violet); } .card.pink { --c: var(--pink); }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.kind { font-family: var(--font-mono); font-size: 11px; color: var(--c); letter-spacing: 0.04em; }
.new {
  font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--bg);
  background: var(--c); padding: 3px 8px; border-radius: 999px; font-weight: 600;
}
h3 { margin: 0; font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--text); }
.blurb { margin: 0; color: var(--text-2); font-size: 15px; line-height: 1.55; flex: 1; }
.stack { display: flex; flex-wrap: wrap; gap: 6px; }
.stack span { font-family: var(--font-mono); font-size: 11px; color: var(--muted); padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border); }
.links { position: relative; z-index: 1; display: flex; flex-wrap: wrap; gap: 14px; margin-top: 4px; }
.links a { font-family: var(--font-mono); font-size: 12px; color: var(--text-2); text-decoration: none; transition: color 0.2s; }
.links a:hover { color: var(--text); }
.links a.primary { color: var(--c); }
.links a.primary:hover { filter: brightness(1.2); }
</style>
