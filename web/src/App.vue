<script setup lang="ts">
import { provide, ref } from 'vue'
import { getDrawings, reloadKey, type Drawing } from './api'

const drawings = ref<Drawing[]>()
const error = ref('')

async function load() {
  try {
    drawings.value = await getDrawings()
  } catch (e) {
    error.value = e instanceof TypeError ? 'Server unreachable.' : String((e as Error).message)
  }
}
load()
provide(reloadKey, load)
</script>

<template>
  <header>
    <RouterLink to="/" class="brand">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M4 20c4-1 6-4 9-9l3-3 3 3-3 3c-5 3-8 5-9 9" />
      </svg>
      <h1>Drawily</h1>
    </RouterLink>
    <nav aria-label="View">
      <RouterLink to="/">Grid</RouterLink>
      <RouterLink to="/timeline">Timeline</RouterLink>
    </nav>
  </header>
  <main>
    <p v-if="error" role="alert">{{ error }}</p>
    <p v-else-if="!drawings" class="muted">Loading…</p>
    <p v-else-if="!drawings.length" class="muted">No drawings yet. Share one from Procreate with the upload Shortcut.</p>
    <RouterView v-else :drawings="drawings" />
  </main>
</template>

<style>
:root {
  color-scheme: dark;
  font-family: Inter, system-ui, sans-serif;
  background: #141416;
  color: #eceae6;
  --muted: #9a9893;
  --line: #2a2a2f;
  --surface: #1e1e22;
  --raised: #24242a;
  --accent: #f2b34a;
}
body {
  margin: 0;
}
a {
  color: inherit;
}
a:hover {
  color: var(--accent);
}
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
button,
select {
  font: inherit;
  color: inherit;
  background: var(--raised);
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 0.5rem 0.875rem;
}
button:hover:not(:disabled) {
  border-color: var(--accent);
}
button:disabled {
  opacity: 0.5;
}
.muted {
  color: var(--muted);
}
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  padding: 0.75rem clamp(1rem, 3vw, 2.5rem);
  border-bottom: 1px solid var(--line);
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--accent);
}
.brand h1 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #eceae6;
}
nav {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: #1f1f23;
}
nav a {
  padding: 0.625rem 1.125rem;
  border-radius: 7px;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  color: var(--muted);
}
nav a.router-link-exact-active {
  background: #2e2e34;
  color: #eceae6;
}
main {
  padding: 2rem clamp(1rem, 3vw, 2.5rem);
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr));
  gap: 1.5rem;
}
</style>
