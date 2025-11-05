# Telegram Mini App (TMA) Starter

A modern Vue 3 application optimized for Telegram Mini Apps, featuring responsive design, Telegram WebApp integration, and a clean component architecture.

## 🌟 Features

- 🚀 Built with Vue 3 Composition API and `<script setup>`
- 📱 Responsive design with mobile-first approach
- 🤖 Seamless Telegram Mini App integration
- 🎨 Modern UI with Telegram-inspired design system
- 🛠️ Component-based architecture
- 📦 Package management with npm
- 🎯 Optimized for performance and accessibility
- 🔄 Real-time data with Supabase
- 🔄 Smooth mobile navigation with drawer menu

## ✨ Key Components

- **Responsive Navigation**: Adaptive menu with desktop and mobile views
- **Mobile Drawer**: Smooth sliding menu for mobile devices
- **Telegram WebApp**: Native look and feel with theme support
- **Modern Icons**: Beautiful and consistent icons with Lucide
- **Optimized Build**: Fast loading with Vite

## 🛠️ Tech Stack

- **Frontend Framework**: [Vue 3](https://vuejs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: Vue 3 Reactivity API
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **Styling**: Modern CSS with CSS Variables
- **Backend Services**: [Supabase](https://supabase.com/)
- **UI Components**: Custom built with Vue 3

## 🎨 Design System

### Styling Architecture

The application uses a modular SCSS architecture with a focus on maintainability and theming. The styling system is built with the following principles:

1. **Component-based styling**: Each component has its own styles, scoped to prevent conflicts
2. **Design Tokens**: Centralized variables for colors, spacing, and typography
3. **Utility-First**: Reusable utility classes for common patterns
4. **Theming**: Built-in support for light/dark modes with Telegram WebApp integration

### Directory Structure

```
src/
├── styles/                # Global styles
│   ├── _variables.scss    # Design tokens and theme variables
│   ├── _base.scss        # Base styles and resets
│   ├── _utilities.scss   # Utility classes and mixins
│   └── main.scss         # Main styles entry point
├── components/           # Component styles (co-located with components)
└── views/                # View-specific styles (co-located with views)
```

### Theme System

The application supports both system preferences and Telegram's built-in theme. The theming is handled through CSS custom properties that automatically adapt to the current theme.

#### Theme Variables

Core theme variables follow Telegram's design language:

```scss
:root {
  // Light theme (default)
  --tg-theme-bg-color: #ffffff;
  --tg-theme-text-color: #000000;
  --tg-theme-hint-color: #707579;
  --tg-theme-link-color: #3390ec;
  --tg-theme-button-color: #3390ec;
  --tg-theme-button-text-color: #ffffff;
  --tg-theme-secondary-bg-color: #f4f4f5;
  --tg-theme-header-bg-color: #f8f8f8;
  --tg-theme-accent-text-color: #3390ec;
  --tg-theme-section-bg-color: #f8f8f8;
  --tg-theme-section-header-text-color: #707579;
  --tg-theme-subtitle-text-color: #707579;
  --tg-theme-destructive-text-color: #ff3b30;
}

// Dark theme overrides
:root[data-theme="dark"] {
  --tg-theme-bg-color: #0f0f0f;
  --tg-theme-text-color: #ffffff;
  // ... other dark theme variables
}
```

#### Using Theme Variables

Always use theme variables instead of hardcoded colors to ensure proper theming:

```scss
.component {
  background-color: var(--tg-theme-bg-color);
  color: var(--tg-theme-text-color);
  border: 1px solid var(--tg-theme-hint-color);
}
```

### Component Styling

Each component should have its own scoped styles. For Vue components, use `<style scoped>`:

```vue
<template>
  <div class="my-component">
    <!-- Component markup -->
  </div>
</template>

<style scoped>
.my-component {
  padding: var(--tg-spacing);
  background: var(--tg-theme-bg-color);
}
</style>
```

### Utility Classes

Common utility classes are available for frequently used styles:

- Layout: `.flex`, `.flex-col`, `.items-center`, `.justify-between`
- Spacing: `.p-2`, `.m-2`, `.gap-2`
- Typography: `.text-center`, `.text-muted`, `.text-ellipsis`
- Visibility: `.hidden`

### Best Practices

1. **Use CSS Custom Properties**: Always use theme variables for colors and spacing
2. **Mobile-First**: Write styles for mobile first, then use media queries for larger screens
3. **Component Scoping**: Use scoped styles to prevent CSS conflicts
4. **BEM Naming**: Follow BEM naming convention for complex components
5. **Responsive Design**: Use relative units (rem, em, %) for better scaling

### Theme Detection

The application automatically detects and applies the appropriate theme based on the user's system preferences or Telegram WebApp settings. The theme can be toggled programmatically by adding/removing the `data-theme="dark"` attribute on the root element.

### Customization

To customize the theme, modify the variables in `src/styles/_variables.scss`. The application will automatically pick up the changes and apply them throughout the UI.

### Browser Support

The styling system works in all modern browsers that support CSS Custom Properties (CSS Variables). For older browsers, consider adding appropriate fallbacks or using a CSS preprocessor with a polyfill.

## 📁 Project Structure

```
tg_l_main/
├── public/                # Static files
│   └── favicon.ico        # Site favicon
├── src/                   # Source code
│   ├── assets/            # Static assets
│   │   ├── main.css      # Global styles
│   │   └── vue.svg       # Vue logo
│   ├── components/        # Reusable components
│   │   ├── navigation/   # Navigation components
│   │   │   ├── BurgerButton.vue  # Mobile menu button
│   │   │   ├── DesktopNav.vue    # Desktop navigation
│   │   │   ├── MobileDrawer.vue  # Mobile menu drawer
│   │   │   └── NavLink.vue       # Navigation link component
│   │   └── HelloWorld.vue # Example component
│   ├── composables/      # Composable functions
│   │   └── useDrawer.js  # Drawer menu logic
│   ├── layout/           # Layout components
│   │   ├── AppFooter.vue # App footer
│   │   ├── AppHeader.vue # App header with navigation
│   │   └── AppLayout.vue # Main layout wrapper
│   ├── router/           # Routing configuration
│   │   └── index.js      # Route definitions
│   ├── utils/            # Utility functions
│   │   └── navigation.js # Navigation helpers
│   ├── views/            # Page components
│   │   └── ProfilesView.vue # Profiles page
│   ├── App.vue           # Root component
│   ├── main.js           # Application entry point
│   ├── style.css         # Global styles
│   └── supabase.js       # Supabase configuration
├── .gitignore           # Git ignore file
├── index.html           # Main HTML template
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript configuration
└── vite.config.js       # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later recommended)
- npm (comes with Node.js)
- Telegram client for testing

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/tg_l_main.git
   cd tg_l_main
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Supabase configuration:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. Start the development server
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

   > **Note**: If port 3000 is in use, you can change it in `vite.config.js`

## 🛠 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Lint and fix files

### Development Tips

- The application uses Vue 3's Composition API with `<script setup>` syntax
- Component styles are scoped using `<style scoped>`
- For global styles, use the `src/assets/main.css` file
- The navigation system is fully responsive with a mobile-first approach
- The drawer menu is implemented using the `useDrawer` composable

### Building for Production

To create a production build:

```bash
npm run build
```

The production build will be available in the `dist` directory.

## 📱 Telegram Mini App Integration

This project is optimized for Telegram Mini Apps with:

- WebApp integration for native look and feel
- Responsive design that works in both standalone and Telegram WebView
- Support for Telegram theme changes
- Smooth animations optimized for mobile
- Mobile-first navigation with drawer menu

### Testing in Telegram

- The app is designed to work both as a standalone web app and as a Telegram Mini App
- When opened in a regular browser, it will show a standard web interface
- For Telegram WebApp integration, it will automatically adapt to the Telegram environment

### Development Workflow

1. Start the development server:
   ```bash
   npm run dev
   ```

2. The application will be available at `http://localhost:3000`

3. For testing in Telegram, expose your local server using a tool like ngrok:
   ```bash
   ngrok http 3000
   ```

4. Use the ngrok URL in your Telegram bot's web app settings

### Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_TELEGRAM_BOT_TOKEN=your-telegram-bot-token  # Optional, for bot interactions
```

> **Security Note**: Never commit sensitive keys to version control. The `.env` file is included in `.gitignore` by default.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Vue.js](https://vuejs.org/) - The Progressive JavaScript Framework
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Telegram WebApp](https://core.telegram.org/bots/webapps) - Telegram Mini Apps documentation
- [Lucide](https://lucide.dev/) - Beautiful & consistent icons
   npm install
   ```

3. Create a `.env` file in the root directory and add your Supabase configuration:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

## 🛠️ Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
