<script setup>
import { useRoute } from 'vue-router';
import { navigationItems, isActive } from '../../utils/navigation';
import NavLink from './NavLink.vue';

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
});

const route = useRoute();
</script>

<template>
  <div class="mobile-drawer" :class="{ 'is-open': isOpen }">
    <div class="drawer-overlay" @click="onClose"></div>
    <div class="drawer-content">
      <div class="drawer-header">
        <h3>Menu</h3>
        <button class="close-button" @click="onClose" aria-label="Close menu">
          <span>&times;</span>
        </button>
      </div>
      <nav class="mobile-nav">
        <NavLink
          v-for="item in navigationItems"
          :key="item.path"
          :to="item.path"
          :icon="item.icon"
          :is-mobile="true"
          :class="{ active: isActive(route.path, item) }"
          @click="onClose"
        >
          {{ item.name }}
        </NavLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100vh;
  z-index: 1000;
  pointer-events: none;
  transition: opacity 0.3s ease;
  opacity: 0;
}

.mobile-drawer.is-open {
  pointer-events: auto;
  opacity: 1;
}

.drawer-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.mobile-drawer.is-open .drawer-overlay {
  opacity: 1;
}

.drawer-content {
  position: absolute;
  top: 0;
  right: -320px;
  width: 300px;
  height: 100%;
  background-color: var(--tg-theme-bg-color, #ffffff);
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding-bottom: 1rem;
}

.mobile-drawer.is-open .drawer-content {
  transform: translateX(-320px);
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--tg-theme-hint-color, #999999);
}

.drawer-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--tg-theme-text-color, #000000);
}

.close-button {
  background: none;
  border: none;
  font-size: 1.75rem;
  line-height: 1;
  color: var(--tg-theme-text-color, #000000);
  cursor: pointer;
  padding: 0.25rem;
  opacity: 0.7;
  transition: opacity 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.close-button:hover {
  opacity: 1;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0;
}

/* Animation for menu items */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.mobile-nav-link {
  animation: slideIn 0.3s ease forwards;
  opacity: 0;
}

.mobile-nav-link:nth-child(1) { animation-delay: 0.1s; }
.mobile-nav-link:nth-child(2) { animation-delay: 0.15s; }
.mobile-nav-link:nth-child(3) { animation-delay: 0.2s; }
</style>
