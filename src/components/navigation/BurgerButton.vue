<script setup>
import { Menu, X } from 'lucide-vue-next';

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClick: {
    type: Function,
    required: true,
  },
});
</script>

<template>
  <button
    class="burger-button"
    :class="{ 'is-active': isOpen }"
    @click="onClick"
    aria-label="Toggle menu"
  >
    <Menu v-if="!isOpen" :size="24" class="menu-icon" />
    <X v-else :size="24" class="close-icon" />
  </button>
</template>

<style scoped>
.burger-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--tg-theme-text-color, #000000);
  z-index: 1001;
  transition: opacity 0.2s ease;
}

.burger-button:hover {
  opacity: 0.8;
}

.menu-icon,
.close-icon {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.close-icon {
  color: var(--tg-theme-link-color, #2ea6ff);
}

/* Animation for menu icon */
.burger-button.is-active .menu-icon {
  transform: rotate(180deg);
  opacity: 0;
}

.burger-button:not(.is-active) .close-icon {
  transform: rotate(-180deg);
  opacity: 0;
}
</style>
