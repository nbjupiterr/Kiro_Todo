import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Profile {
  name: string;
  email: string;
  avatar: string;
  avatarColor: string;
}

interface AuthState {
  isAuthenticated: boolean;
  profile: Profile;
  login: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<Profile>) => void;
}

const defaultProfile: Profile = {
  name: 'User',
  email: '',
  avatar: '/assets/icons/5e51c6d88c34f86ae14980f1_peep-4.png',
  avatarColor: '#ffffff',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      profile: defaultProfile,

      login: () => {
        set({ isAuthenticated: true });
      },

      logout: () => {
        set({ isAuthenticated: false });
      },

      updateProfile: (updates: Partial<Profile>) => {
        set((state) => ({
          profile: { ...state.profile, ...updates },
        }));
      },
    }),
    {
      name: 'kiro-todo-auth',
    }
  )
);
