import { Home, Users, Info } from 'lucide-vue-next';

export const navigationItems = [
  {
    name: 'Home',
    path: '/',
    icon: Home,
    activePaths: ['/'],
  },
  {
    name: 'Profiles',
    path: '/profiles',
    icon: Users,
    activePaths: ['/profiles', '/profiles/'],
  },
  {
    name: 'About',
    path: '/about',
    icon: Info,
    activePaths: ['/about'],
  },
  {
    name: 'Settings',
    path: '/settings',
    icon: Info,
    activePaths: ['/settings'],
  }
];

export function isActive(routePath, item) {
  return item.activePaths.some(path => 
    routePath === path || routePath.startsWith(path + '/')
  );
}
