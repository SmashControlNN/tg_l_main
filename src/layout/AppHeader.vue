<template>
  <header class="app-header">
    <div class="container">
      <nav class="nav">
        <router-link to="/" class="logo">
          <span>Profiles App</span>
        </router-link>
        <div class="nav-links">
          <router-link to="/" class="nav-link" active-class="active">
            Home
          </router-link>
          <router-link to="/profiles" class="nav-link" active-class="active">
            Profiles
          </router-link>
          <router-link to="/about" class="nav-link" active-class="active">
            About
          </router-link>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
// No script logic needed for now
</script>

<style scoped>
.app-header {
  background-color: var(--color-header-bg);
  color: var(--color-header-text);
  padding: var(--spacing-md) 0;
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
}

.container {
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.logo {
  color: var(--color-header-text);
  text-decoration: none;
  font-size: var(--font-size-xl);
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.nav-links {
  display: flex;
  gap: var(--spacing-lg);
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-weight: 500;
  padding: var(--spacing-sm) 0;
  position: relative;
  transition: var(--transition-fast);
}

.nav-link:hover {
  color: white;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--color-primary);
  transition: var(--transition-base);
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-link.active {
  color: white;
}

@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .nav-links {
    width: 100%;
    justify-content: space-around;
  }
}
</style>
