<template>
  <div class="home-view">
    <div class="hero">
      <h1>Welcome to Profiles App</h1>
      <p>Manage your profiles with ease</p>
      <router-link to="/profiles" class="cta-button">
        View Profiles
      </router-link>
    </div>
    
    <div class="features">
      <div class="feature-card">
        <h3>Easy Management</h3>
        <p>Add, view, and manage all your profiles in one place.</p>
      </div>
      <div class="feature-card">
        <h3>Real-time Updates</h3>
        <p>See changes instantly with our real-time database.</p>
      </div>
      <div class="feature-card">
        <h3>Secure</h3>
        <p>Your data is safe with our secure infrastructure.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script logic needed for now
</script>

<style scoped>
.home-view {
  max-width: 100%;
  padding: var(--spacing-xl) 0;
}

.hero {
  text-align: center;
  padding: 4rem var(--spacing-md);
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-2xl);
}

.hero h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-md);
  color: var(--color-text);
}

.hero p {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
}

.cta-button {
  display: inline-block;
  background-color: var(--color-primary);
  color: white;
  padding: 0.75rem var(--spacing-lg);
  border-radius: var(--radius);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition-fast);
}

.cta-button:hover {
  background-color: var(--color-primary-hover);
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  margin-top: var(--spacing-xl);
}

.feature-card {
  background: var(--color-bg);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: var(--transition-fast);
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.feature-card h3 {
  color: var(--color-text);
  margin-bottom: 0.75rem;
}

.feature-card p {
  color: var(--color-text-secondary);
  line-height: var(--line-height-normal);
}

@media (prefers-color-scheme: dark) {
  .hero {
    background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
  }
}
</style>
