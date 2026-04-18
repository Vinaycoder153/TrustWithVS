import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isMockMode } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { setUser, setSession, setSubscription, setLoading } = useAuthStore();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (isMockMode) {
      setInitialized(true);
      return;
    }
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setInitialized(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const register = async (email, password, name, accountType) => {
    if (isMockMode) {
      const mockUser = { id: 'mock-1', email, name, accountType, subscription: 'free' };
      setUser(mockUser);
      setSession({ user: mockUser });
      return { user: mockUser };
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { data: { name, accountType } },
      });
      if (error) throw error;
      return data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    if (isMockMode) {
      const mockUser = { id: 'mock-1', email, name: 'Demo User', subscription: 'free' };
      setUser(mockUser);
      setSession({ user: mockUser });
      return { user: mockUser };
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    if (isMockMode) {
      const mockUser = { id: 'mock-google', email: 'demo@gmail.com', name: 'Google User', subscription: 'free' };
      setUser(mockUser);
      setSession({ user: mockUser });
      return { user: mockUser };
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) throw error;
  };

  const logout = async () => {
    if (!isMockMode) await supabase.auth.signOut();
    useAuthStore.getState().logout();
  };

  const upgradeUser = async () => {
    setSubscription('premium');
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ register, login, loginWithGoogle, logout, upgradeUser, initialized }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
