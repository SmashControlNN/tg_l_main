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

/* Sticky */
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #2b3a50;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.app-footer {
  position: sticky;
  bottom: 0;
  z-index: 100;
  background: grey;
  box-shadow: 0 -2px 4px rgba(0,0,0,0.05);
}

/* Scroll only inside main */
.main-content {
  overflow-y: auto;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  box-sizing: border-box;
}

/* Thin, elegant scrollbar */
.main-content::-webkit-scrollbar {
  width: 6px;
}

.main-content::-webkit-scrollbar-thumb {
  background: rgba(120, 120, 120, 0.4);
  border-radius: 4px;
}

.main-content::-webkit-scrollbar-thumb:hover {
  background: rgba(120, 120, 120, 0.6);
}

.main-content::-webkit-scrollbar-track {
  background: transparent;
}

/* Firefox scrollbar */
.main-content {
  scrollbar-width: thin;
  scrollbar-color: rgba(120,120,120,0.5) transparent;
}

/* Adaptive */
@media (max-width: 768px) {
  .main-content {
    max-width: 100%;
    padding: 0.75rem;
  }
}
</style>
