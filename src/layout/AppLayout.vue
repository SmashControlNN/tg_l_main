<template>
  <div class="app-layout">
    <AppHeader class="app-header" />

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <AppFooter class="app-footer" />
  </div>
</template>

<script setup>
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'
</script>

<style scoped>
.app-layout {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-header-bg);
  box-shadow: var(--shadow-sm);
}

.app-footer {
  position: sticky;
  bottom: 0;
  z-index: 100;
  background: var(--color-footer-bg);
  box-shadow: 0 -2px 4px rgba(0,0,0,0.05);
}

.main-content {
  overflow-y: auto;
  width: 100%;
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: var(--spacing-md);
  box-sizing: border-box;
}

.main-content::-webkit-scrollbar {
  width: 6px;
}

.main-content::-webkit-scrollbar-thumb {
  background: rgba(120, 120, 120, 0.4);
  border-radius: var(--radius);
}

.main-content::-webkit-scrollbar-thumb:hover {
  background: rgba(120, 120, 120, 0.6);
}

.main-content::-webkit-scrollbar-track {
  background: transparent;
}

.main-content {
  scrollbar-width: thin;
  scrollbar-color: rgba(120,120,120,0.5) transparent;
}

@media (max-width: 768px) {
  .main-content {
    max-width: 100%;
    padding: 0.75rem;
  }
}
</style>
