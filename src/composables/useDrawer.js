import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';

export function useDrawer() {
  const router = useRouter();
  const isOpen = ref(false);

  const toggle = () => {
    isOpen.value = !isOpen.value;
    document.body.style.overflow = isOpen.value ? 'hidden' : '';
  };

  const close = () => {
    if (!isOpen.value) return;
    isOpen.value = false;
    document.body.style.overflow = '';
  };

  // Close drawer when route changes
  const unwatch = router.afterEach(() => {
    close();
  });

  // Close drawer on escape key press
  const handleEscape = (e) => {
    if (e.key === 'Escape' && isOpen.value) {
      close();
    }
  };

  onMounted(() => {
    window.addEventListener('keydown', handleEscape);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('keydown', handleEscape);
    unwatch();
    document.body.style.overflow = '';
  });

  return {
    isOpen,
    toggle,
    close
  };
}
