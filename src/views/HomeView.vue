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
  padding: 2rem 0;
}

.hero {
  text-align: center;
  padding: 4rem 1rem;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
  border-radius: 8px;
  margin-bottom: 3rem;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.hero p {
  font-size: 1.2rem;
  color: #4a5568;
  margin-bottom: 2rem;
}

.cta-button {
  display: inline-block;
  background-color: #42b883;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.cta-button:hover {
  background-color: #359f73;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #2c3e50;
  margin-bottom: 0.75rem;
}

.feature-card p {
  color: #4a5568;
  line-height: 1.6;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .hero {
    background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
  }
  
  .hero h1 {
    color: #f7fafc;
  }
  
  .hero p {
    color: #cbd5e0;
  }
  
  .feature-card {
    background: #2d3748;
  }
  
  .feature-card h3 {
    color: #f7fafc;
  }
  
  .feature-card p {
    color: #cbd5e0;
  }
}
</style>
