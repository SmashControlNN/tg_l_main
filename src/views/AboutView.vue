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
  padding: 2rem 0;
}

.about-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
}

.about-section {
  margin-bottom: 3rem;
}

h2 {
  color: #2c3e50;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  position: relative;
  padding-bottom: 0.5rem;
}

h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background-color: #42b883;
}

p {
  color: #4a5568;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  position: relative;
  padding-left: 1.75rem;
  margin-bottom: 0.75rem;
  color: #4a5568;
}

.features-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #42b883;
  font-weight: bold;
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;
}

.tech-item {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.tech-item h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.tech-item p {
  margin-bottom: 0.5rem;
  color: #4a5568;
}

a {
  color: #42b883;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

a:hover {
  color: #359f73;
  text-decoration: underline;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  h1, h2, h3 {
    color: #f7fafc;
  }
  
  p, .features-list li {
    color: #cbd5e0;
  }
  
  .tech-item {
    background: #2d3748;
  }
  
  .tech-item p {
    color: #cbd5e0;
  }
  
  a {
    color: #63b3ed;
  }
  
  a:hover {
    color: #4299e1;
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }
  
  h2 {
    font-size: 1.5rem;
  }
  
  .tech-stack {
    grid-template-columns: 1fr;
  }
}
</style>
