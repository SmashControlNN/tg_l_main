<script setup>
import { useRoute } from 'vue-router';
import { navigationItems, isActive } from '../../utils/navigation';
import NavLink from './NavLink.vue';

const route = useRoute();
</script>

<template>
  <nav class="desktop-nav">
    <NavLink
      v-for="item in navigationItems"
      :key="item.path"
      :to="item.path"
      :icon="item.icon"
      :class="{ active: isActive(route.path, item) }"
      @click="$emit('navigate')"
    >
      {{ item.name }}
    </NavLink>
  </nav>
</template>

<style scoped>
.desktop-nav {
  display: none;
  gap: 1.5rem;
  align-items: center;
}

/* Show only on larger screens */
@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
}
</style>
