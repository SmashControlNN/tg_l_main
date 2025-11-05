<template>
  <div class="home-view">
    <div class="hero">
      <h1>Welcome to Telegram Mini App</h1>
      <p v-if="!isLoading">Hello, {{ userData?.first_name || 'User' }}!</p>
      <p v-else>Loading user data...</p>
    </div>
    
    <div class="user-data" v-if="!isLoading && userData">
      <h2>Your Telegram Data</h2>
      <div class="data-grid">
        <div class="data-card" v-for="(value, key) in userData" :key="key">
          <h3 style="color: #359f73">{{ formatKey(key) }}</h3>
          <div v-if="key === 'photo_url' && value">
            <img :src="value" :alt="'User photo'" style="max-width: 60px; max-height: 60px; border-radius: 50%;" />
          </div>
          <p>{{ value || 'Not provided' }}</p>
        </div>
        <div>TEST TELEGRAM</div>
      </div>
      
      <div class="webapp-data">
        <h3>WebApp Data</h3>
        <div class="data-card">
          <h4>Platform</h4>
          <p>{{ webAppData.platform || 'Unknown' }}</p>
        </div>
        <div class="data-card">
          <h4>Color Scheme</h4>
          <p>{{ webAppData.colorScheme }}</p>
        </div>
        <div class="data-card">
          <h4>Viewport Height</h4>
          <p>{{ webAppData.viewportHeight }}px</p>
        </div>
      </div>
    </div>
    
    <div class="loading" v-else-if="isLoading">
      <p>Loading your data...</p>
    </div>
    
    <div class="error" v-else>
      <p>Failed to load Telegram data. Please open this app in Telegram.</p>
      <p v-if="!isLoading" class="debug-info">
        Debug info: {{ debugInfo }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { WebApp } from '@twa-dev/sdk';

const isLoading = ref(true);
const userData = ref(null);
const debugInfo = ref('');
const webAppData = ref({
  platform: 'Not available',
  colorScheme: 'light',
  viewportHeight: 0
});

// Add TypeScript interface for user data
interface TelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  [key: string]: any;
}

const formatKey = (key: string): string => {
  return key
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

onMounted(() => {
  console.log('Component mounted, checking for Telegram WebApp...');
  
  try {
    // Safely access the WebApp object
    const webApp = window.Telegram?.WebApp;
    console.log('WebApp object:', webApp || 'Not found');
    
    // Check WebApp availability with more detailed logging
    const hasWebApp = !!webApp;
    const hasInitData = !!webApp?.initDataUnsafe || !!webApp?.initData;
    const hasPlatform = !!webApp?.platform;
    
    console.log('WebApp check:', { hasWebApp, hasInitData, hasPlatform });
    
    if (!hasWebApp) {
      const errorMsg = 'Telegram WebApp object not found. Make sure the script is loaded correctly.';
      console.error(errorMsg);
      debugInfo.value = errorMsg;
      return;
    }
    
    if (!hasInitData && !hasPlatform) {
      const warningMsg = 'Telegram WebApp is not properly initialized. Make sure to open the app through Telegram.';
      console.warn(warningMsg);
      
      // Try to force expand and show the main button for debugging
      try {
        webApp.expand();
        if (webApp.MainButton) {
          webApp.MainButton.show();
        }
      } catch (e) {
        console.error('Error trying to expand WebApp:', e);
      }
      return;
    }

    // Safe expand call
    if (typeof webApp.expand === 'function') {
      webApp.expand();
    }

    // Get user data (try several fallbacks)
    const initData = webApp.initDataUnsafe?.user || 
                    (typeof webApp.initDataUnsafe === 'object' ? webApp.initDataUnsafe : null) || 
                    (typeof webApp.initData === 'object' ? webApp.initData?.user || webApp.initData : null);

    if (initData) {
      userData.value = initData as TelegramUser;

      // Get additional WebApp data
      webAppData.value = {
        platform: webApp.platform,
        colorScheme: webApp.colorScheme,
        viewportHeight: webApp.viewportHeight,
        initData: webApp.initData,
        version: webApp.version,
        themeParams: webApp.themeParams
      };
    }
  } catch (error: any) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error initializing Telegram WebApp:', error);
    debugInfo.value = `Error: ${errorMessage}`;
  } finally {
    isLoading.value = false;
    
    // Log final state using optional chaining
    const webApp = window.Telegram?.WebApp;
    debugInfo.value = `WebApp: ${webApp ? 'Found' : 'Not found'}, ` +
                    `InitData: ${webApp?.initData ? 'Exists' : 'Missing'}, ` +
                    `Platform: ${webApp?.platform || 'Unknown'}`;
  }
});
</script>

<!--<style scoped>-->
<!--.home-view {-->
<!--  max-width: 100%;-->
<!--  padding: 1rem;-->
<!--  color: var(&#45;&#45;tg-theme-text-color, #000000);-->
<!--  background: var(&#45;&#45;tg-theme-bg-color, #ffffff);-->
<!--  min-height: 100vh;-->
<!--}-->

<!--.hero {-->
<!--  text-align: center;-->
<!--  padding: 2rem 1rem;-->
<!--  margin-bottom: 2rem;-->
<!--  border-radius: 12px;-->
<!--  background: var(&#45;&#45;tg-theme-secondary-bg-color, #f4f4f5);-->
<!--  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);-->
<!--}-->

<!--.hero h1 {-->
<!--  font-size: 1.75rem;-->
<!--  margin-bottom: 0.5rem;-->
<!--  color: var(&#45;&#45;tg-theme-text-color, #000000);-->
<!--}-->

<!--.hero p {-->
<!--  font-size: 1.1rem;-->
<!--  color: var(&#45;&#45;tg-theme-hint-color, #707579);-->
<!--  margin-bottom: 0;-->
<!--}-->

<!--.user-data {-->
<!--  max-width: 800px;-->
<!--  margin: 0 auto;-->
<!--  padding: 0 1rem;-->
<!--}-->

<!--.user-data h2 {-->
<!--  font-size: 1.5rem;-->
<!--  margin-bottom: 1.5rem;-->
<!--  color: var(&#45;&#45;tg-theme-text-color, #000000);-->
<!--  text-align: center;-->
<!--}-->

<!--.data-grid {-->
<!--  display: grid;-->
<!--  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));-->
<!--  gap: 1rem;-->
<!--  margin-bottom: 2rem;-->
<!--}-->

<!--.data-card {-->
<!--  background: var(&#45;&#45;tg-theme-secondary-bg-color, #f4f4f5);-->
<!--  padding: 1.25rem;-->
<!--  border-radius: 10px;-->
<!--  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);-->
<!--  transition: transform 0.2s, box-shadow 0.2s;-->
<!--}-->

<!--.data-card:hover {-->
<!--  transform: translateY(-2px);-->
<!--  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);-->
<!--}-->

<!--.data-card h3 {-->
<!--  font-size: 0.9rem;-->
<!--  color: var(&#45;&#45;tg-theme-hint-color, #707579);-->
<!--  margin: 0 0 0.5rem 0;-->
<!--  text-transform: uppercase;-->
<!--  letter-spacing: 0.5px;-->
<!--  font-weight: 600;-->
<!--}-->

<!--.data-card p {-->
<!--  font-size: 1rem;-->
<!--  color: var(&#45;&#45;tg-theme-text-color, #000000);-->
<!--  margin: 0;-->
<!--  word-break: break-word;-->
<!--}-->

<!--.webapp-data {-->
<!--  background: var(&#45;&#45;tg-theme-secondary-bg-color, #f4f4f5);-->
<!--  padding: 1.5rem;-->
<!--  border-radius: 10px;-->
<!--  margin-top: 2rem;-->
<!--}-->

<!--.webapp-data h3 {-->
<!--  font-size: 1.25rem;-->
<!--  margin: 0 0 1rem 0;-->
<!--  color: var(&#45;&#45;tg-theme-text-color, #000000);-->
<!--  text-align: center;-->
<!--}-->

<!--.loading, .error {-->
<!--  text-align: center;-->
<!--  padding: 2rem;-->
<!--  font-size: 1.1rem;-->
<!--  color: var(&#45;&#45;tg-theme-hint-color, #707579);-->
<!--}-->

<!--/* Dark mode support */-->
<!--:root {-->
<!--  &#45;&#45;tg-theme-bg-color: #ffffff;-->
<!--  &#45;&#45;tg-theme-text-color: #000000;-->
<!--  &#45;&#45;tg-theme-hint-color: #707579;-->
<!--  &#45;&#45;tg-theme-link-color: #3390ec;-->
<!--  &#45;&#45;tg-theme-button-color: #3390ec;-->
<!--  &#45;&#45;tg-theme-button-text-color: #ffffff;-->
<!--  &#45;&#45;tg-theme-secondary-bg-color: #f4f4f5;-->
<!--}-->

<!--/* Responsive adjustments */-->
<!--@media (max-width: 600px) {-->
<!--  .data-grid {-->
<!--    grid-template-columns: 1fr;-->
<!--  }-->
<!--  -->
<!--  .hero h1 {-->
<!--    font-size: 1.5rem;-->
<!--  }-->
<!--  -->
<!--  .hero p {-->
<!--    font-size: 1rem;-->
<!--  }-->
<!--}-->

<!--/* Dark mode support */-->
<!--@media (prefers-color-scheme: dark) {-->
<!--  .hero {-->
<!--    background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);-->
<!--  }-->
<!--  -->
<!--  .hero h1 {-->
<!--    color: #f7fafc;-->
<!--  }-->
<!--  -->
<!--  .hero p {-->
<!--    color: #cbd5e0;-->
<!--  }-->
<!--  -->
<!--  .feature-card {-->
<!--    background: #2d3748;-->
<!--  }-->
<!--  -->
<!--  .feature-card h3 {-->
<!--    color: #f7fafc;-->
<!--  }-->
<!--  -->
<!--  .feature-card p {-->
<!--    color: #cbd5e0;-->
<!--  }-->
<!--}-->
<!--</style>-->
