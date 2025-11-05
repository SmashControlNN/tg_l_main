<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const props = defineProps({
  to: {
    type: String,
    required: true,
  },
  icon: {
    type: [Object, Function],
    required: true,
  },
  isMobile: {
    type: Boolean,
    default: false,
  },
  onClick: {
    type: Function,
    default: () => {},
  },
});

const isActive = computed(() => {
  const path = route.path;
  return path === props.to || path.startsWith(props.to + '/');
});

const iconSize = computed(() => (props.isMobile ? 20 : 18));
</script>

<template>
  <router-link
    :to="to"
    class="nav-link"
    :class="{
      'mobile-nav-link': isMobile,
      active: isActive,
    }"
    @click="onClick"
  >
    <component :is="icon" :size="iconSize" class="nav-icon" />
    <span><slot /></span>
  </router-link>
</template>

<style scoped>
.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  text-decoration: none;
  color: var(--tg-theme-text-color, #000000);
  transition: background-color 0.2s ease, color 0.2s ease;
  font-size: 0.9375rem;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
  background-color: var(--tg-theme-secondary-bg-color, #f4f4f5);
  color: var(--tg-theme-link-color, #2ea6ff);
}

.nav-icon {
  flex-shrink: 0;
  transition: color 0.2s ease;
}

/* Mobile specific styles */
.mobile-nav-link {
  padding: 1rem 1.5rem;
  font-size: 1rem;
  width: 100%;
}
</style>
