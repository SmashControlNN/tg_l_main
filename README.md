# TG-L Project

Vue 3 application built with Vite, featuring modern web technologies and best practices for state management and routing.

## 🚀 Features

- ⚡ Built with Vue 3 Composition API and `<script setup>`
- 🎨 Modern and responsive UI components
- 🏗️ Project structure following Vue 3 best practices
- 📦 Package management with npm
- 🔄 State management with Pinia
- 🛣️ Client-side routing with Vue Router
- 🔌 Integration with Supabase for backend services

## 🛠️ Tech Stack

- **Frontend Framework**: [Vue 3](https://vuejs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **Backend Services**: [Supabase](https://supabase.com/)
- **Styling**: CSS with modern features

## 📁 Project Structure

```
src/
├── assets/          # Static assets (images, styles, etc.)
├── components/      # Reusable Vue components
├── layout/          # Layout components (AppLayout, AppFooter, etc.)
└── main.js          # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/tg-l.git
   cd tg-l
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
