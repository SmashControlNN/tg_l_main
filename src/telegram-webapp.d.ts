declare global {
  interface Window {
    Telegram: {
      WebApp: {
        initData: string;
        initDataUnsafe: {
          user?: {
            id: number;
            first_name?: string;
            last_name?: string;
            username?: string;
            language_code?: string;
            is_premium?: boolean;
          };
          query_id?: string;
          auth_date?: string;
          hash?: string;
        };
        themeParams: Record<string, string>;
        platform: string;
        version: string;
        colorScheme: 'light' | 'dark' | 'system';
        expand: () => void;
        ready: () => void;
        // Add other WebApp methods as needed
      };
    };
  }
}

export {}; // This file needs to be a module
