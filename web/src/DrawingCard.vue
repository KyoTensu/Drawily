<script setup lang="ts">
import { ref } from 'vue'
import { formatDay, type Drawing } from './api'

defineProps<{ drawing: Drawing; showDate?: boolean }>()
const noPreview = ref(false)
</script>

<template>
  <article class="card">
    <div class="preview">
      <!-- The title link below is the accessible one; this one only makes the preview clickable. -->
      <RouterLink :to="`/drawings/${drawing.id}`" tabindex="-1" aria-hidden="true">
        <span v-if="noPreview">No preview</span>
        <img v-else :src="`/api/drawings/${drawing.id}/preview`" alt="" loading="lazy" @error="noPreview = true" />
      </RouterLink>
      <ul class="files">
        <li v-for="f in drawing.files" :key="f.id">
          <a :href="`/api/files/${f.id}`" :aria-label="`Download ${f.filename}`" :title="f.filename">{{ f.format.toUpperCase() }}</a>
        </li>
      </ul>
    </div>
    <div class="title">
      <h2><RouterLink :to="`/drawings/${drawing.id}`">{{ drawing.title }}</RouterLink></h2>
      <span class="count">{{ drawing.files.length }} {{ drawing.files.length === 1 ? 'file' : 'files' }}</span>
    </div>
    <p v-if="showDate" class="date">{{ formatDay(drawing.drawnOn) }}</p>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}
.preview {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface);
  box-shadow: 0 0 0 1px var(--line);
}
.preview > a {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--muted);
  text-decoration: none;
}
.preview img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.files {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  margin: 0;
  padding: 2.25rem 0.625rem 0.625rem;
  background: linear-gradient(to top, rgb(20 20 22 / 0.85), rgb(20 20 22 / 0));
  opacity: 0;
  transition: opacity 0.15s;
}
/* Shown on hover or keyboard focus; always on touch screens, which have no hover. */
.card:hover .files,
.card:focus-within .files {
  opacity: 1;
}
@media (hover: none) {
  .files {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .files {
    transition: none;
  }
}
.files a {
  display: inline-block;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 5px 9px;
  border-radius: 6px;
  background: rgb(36 36 42 / 0.9);
  text-decoration: none;
}
.title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}
h2 {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 500;
  overflow-wrap: anywhere;
}
h2 a {
  text-decoration: none;
}
.count {
  flex-shrink: 0;
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--accent);
  background: #2b2519;
  padding: 3px 8px;
  border-radius: 999px;
}
.date {
  margin: -0.25rem 0 0;
  font-size: 0.8125rem;
  color: var(--muted);
}
</style>
