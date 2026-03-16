import { create } from 'zustand';

interface UserProfile {
  id: string;
  name: string;
  email: string;
}

interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
}

interface AppState {
  profile: UserProfile | null;
  settings: AppSettings;
  setProfile: (profile: UserProfile | null) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

export const useStore = create<AppState>((set) => ({
  profile: null,
  settings: {
    theme: 'system',
    notificationsEnabled: true,
  },
  setProfile: (profile) => set({ profile }),
  updateSettings: (newSettings) => 
    set((state) => ({ 
      settings: { ...state.settings, ...newSettings } 
    })),
}));
