<script setup>
import { useDrawer } from '../composables/useDrawer';
import DesktopNav from '../components/navigation/DesktopNav.vue';
import MobileDrawer from '../components/navigation/MobileDrawer.vue';
import BurgerButton from '../components/navigation/BurgerButton.vue';

const { isOpen: isMenuOpen, toggle: toggleMenu, close: closeMenu } = useDrawer();
</script>

<template>
  <header class="app-header">
    <div class="container">
      <nav class="nav">
        <router-link to="/" class="logo">
          <span>Profiles App</span>
        </router-link>
        
        <DesktopNav />
        <BurgerButton :is-open="isMenuOpen" @click="toggleMenu" />
        <MobileDrawer :is-open="isMenuOpen" @close="closeMenu" />
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* Base styles */
.app-header {
  background-color: var(--tg-theme-bg-color, #ffffff);
  color: var(--tg-theme-text-color, #000000);
  padding: 0.5rem 0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  height: 56px; /* Standard height for app bars */
}

.logo {
  font-weight: 600;
  font-size: 1.25rem;
  color: var(--tg-theme-text-color, #000000);
  text-decoration: none;
  display: flex;
  align-items: center;
  z-index: 1001;
}

/* Desktop Navigation */
.desktop-nav {
  display: none;
  gap: 1.5rem;
  align-items: center;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--tg-theme-text-color, #000000);
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  transition: background-color 0.2s ease, color 0.2s ease;
  font-size: 0.9375rem;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
  background-color: var(--tg-theme-secondary-bg-color, #f4f4f5);
  color: var(--tg-theme-link-color, #2ea6ff);
}

.nav-link i {
  font-size: 1.25rem;
}

/* Burger Button */
.burger-button {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 32px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
  position: relative;
}

.burger-button span {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--tg-theme-text-color, #000000);
  border-radius: 1px;
  transition: all 0.3s ease;
}

.burger-button.is-active span:first-child {
  transform: translateY(11px) rotate(45deg);
}

.burger-button.is-active span:nth-child(2) {
  opacity: 0;
}

.burger-button.is-active span:last-child {
  transform: translateY(-11px) rotate(-45deg);
}

/* Mobile Drawer */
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
}

.close-button:hover {
  opacity: 1;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  color: var(--tg-theme-text-color, #000000);
  text-decoration: none;
  transition: background-color 0.2s ease;
  font-size: 1rem;
  gap: 1rem;
}

.mobile-nav-link i {
  font-size: 1.25rem;
  width: 24px;
  text-align: center;
}

.mobile-nav-link:hover,
.mobile-nav-link.router-link-active {
  background-color: var(--tg-theme-secondary-bg-color, #f4f4f5);
  color: var(--tg-theme-link-color, #2ea6ff);
}

/* Responsive */
@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
  
  .burger-button {
    display: none;
  }
  
  .mobile-drawer {
    display: none;
  }
}

/* Icons */
.nav-icon {
  flex-shrink: 0;
  transition: color 0.2s ease;
}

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
}

.close-button {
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
  opacity: 0.7;
  transition: opacity 0.2s ease;
}

.close-button:hover {
  opacity: 1;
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

/* Smooth transitions */
* {
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

/* Focus styles for accessibility */
button:focus-visible,
a:focus-visible,
input:focus-visible,
.nav-link:focus-visible {
  outline: 2px solid var(--tg-theme-link-color, #2ea6ff);
  outline-offset: 2px;
}

/* Hide scrollbar when menu is open */
body.menu-open {
  overflow: hidden;
  position: fixed;
  width: 100%;
  height: 100%;
}

/* Scrollbar styling for WebKit browsers */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--tg-theme-secondary-bg-color, #f4f4f5);
}

::-webkit-scrollbar-thumb {
  background: var(--tg-theme-hint-color, #999999);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--tg-theme-text-color, #000000);
}

/* For Firefox */
* {
  scrollbar-width: thin;
  scrollbar-color: var(--tg-theme-hint-color, #999999) var(--tg-theme-secondary-bg-color, #f4f4f5);
}

/* Touch feedback for mobile */
@media (hover: none) {
  .nav-link:active,
  .mobile-nav-link:active {
    transform: scale(0.98);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

.logo {
  color: white;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
  transition: color 0.2s ease;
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
  background-color: #42b883;
  transition: width 0.3s ease;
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
    gap: 1rem;
  }
  
  .nav-links {
    width: 100%;
    justify-content: space-around;
  }
}

/* Responsive adjustments */
@media (max-width: 767px) {
  .logo {
    font-size: 1.1rem;
  }
}

/* Hide scrollbar when menu is open */
body.menu-open {
  overflow: hidden;
  position: fixed;
  width: 100%;
  height: 100%;
}

/* Focus styles for accessibility */
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--tg-theme-link-color, #2ea6ff);
  outline-offset: 2px;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
</style>
