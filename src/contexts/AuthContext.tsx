import React, { createContext, useContext, useEffect, useState } from 'react';

// Fake User type to replace Firebase User
interface FakeUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: FakeUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  bypassLogin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FakeUser | null>(null);
  const [loading, setLoading] = useState(false);

  // Check local storage for fake session
  useEffect(() => {
    const savedUser = localStorage.getItem('fake_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const bypassLogin = () => {
    const fakeUser = {
      uid: 'fake-user-123',
      displayName: 'Aurora User',
      email: 'user@aurora.ai',
      photoURL: 'https://picsum.photos/seed/avatar/150/150'
    };
    setUser(fakeUser);
    localStorage.setItem('fake_user', JSON.stringify(fakeUser));
  };

  const signInWithGoogle = async () => {
    bypassLogin();
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('fake_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout, bypassLogin }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
