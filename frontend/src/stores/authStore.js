import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  session: null,
  subscription: 'free',
  loading: false,
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setSubscription: (subscription) => set({ subscription }),
  setLoading: (loading) => set({ loading }),
  logout: () => set({ user: null, session: null, subscription: 'free' }),
}));
