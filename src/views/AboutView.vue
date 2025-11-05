<template>
  <div class="about-view">
    <div class="about-container">
      <h1>About Profiles App</h1>
      
      <section class="about-section">
        <h2>Our Mission</h2>
        <p>
          At Profiles App, we're dedicated to providing a simple yet powerful solution for managing user profiles.
          Our mission is to make profile management intuitive, efficient, and accessible to everyone.
        </p>
      </section>
      
      <section class="about-section">
        <h2>Features</h2>
        <ul class="features-list">
          <li>Create and manage user profiles with ease</li>
          <li>Real-time updates and synchronization</li>
          <li>Responsive design that works on all devices</li>
          <li>Secure data handling and storage</li>
          <li>Intuitive user interface</li>
        </ul>
      </section>
      
      <section class="about-section">
        <h2>Technology Stack</h2>
        <div class="tech-stack">
          <div class="tech-item">
            <h3>Frontend</h3>
            <p>Vue.js 3 with Composition API</p>
            <p>Vue Router for navigation</p>
            <p>Modern CSS with Flexbox and Grid</p>
          </div>
          <div class="tech-item">
            <h3>Backend</h3>
            <p>Supabase for authentication and database</p>
            <p>Real-time data synchronization</p>
          </div>
        </div>
      </section>
      
      <section class="about-section">
        <h2>Get In Touch</h2>
        <p>
          Have questions or feedback? We'd love to hear from you!
          <br>
          Email us at: <a href="mailto:contact@profilesapp.com">contact@profilesapp.com</a>
        </p>
      </section>
    </div>
  </div>
</template>

<script setup>
// No script logic needed for now
</script>

<style scoped>
.about-view {
  max-width: 100%;
  padding: var(--spacing-xl) 0;
}

.about-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

h1 {
  font-size: var(--font-size-4xl);
  color: var(--color-text);
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.about-section {
  margin-bottom: var(--spacing-2xl);
}

h2 {
  color: var(--color-text);
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-lg);
  position: relative;
  padding-bottom: var(--spacing-sm);
}

h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background-color: var(--color-primary);
}

p {
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-lg);
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  position: relative;
  padding-left: 1.75rem;
  margin-bottom: 0.75rem;
  color: var(--color-text-secondary);
}

.features-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--color-primary);
  font-weight: bold;
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  margin-top: var(--spacing-lg);
}

.tech-item {
  background: var(--color-bg-secondary);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.tech-item h3 {
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
  font-size: var(--font-size-lg);
}

.tech-item p {
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-secondary);
}

a {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition-fast);
}

a:hover {
  color: var(--color-primary-hover);
  text-decoration: underline;
}

</style>
