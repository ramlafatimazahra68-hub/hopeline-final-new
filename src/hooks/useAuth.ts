import { useState, useCallback, useEffect } from 'react';
import type { User, UserRole } from '../types';
import { loadUser, saveUser } from '../lib/storage';

const DEMO_SPECIALIST: User = {
  name: 'د. سارة بن علي',
  email: 'sara.benali@hopeline.dz',
  role: 'specialist',
  isSubscribed: true,
  avatar: 'سا',
};

const DEMO_TEACHER: User = {
  name: 'أ. كريم بوزيد',
  email: 'karim.bouzid@hopeline.dz',
  role: 'teacher',
  isSubscribed: false,
  avatar: 'كر',
};

const DEMO_PARENT: User = {
  name: 'فاطمة بن يوسف',
  email: 'fatima@example.com',
  role: 'parent',
  isSubscribed: false,
  avatar: 'فا',
};

function makeAvatar(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return parts[0][0] + parts[1][0];
  return name.slice(0, 2);
}

export function useAuth() {
  const [user, setUserState] = useState<User | null>(() => loadUser());

  useEffect(() => {
    saveUser(user);
  }, [user]);

  const login = useCallback((role: UserRole) => {
    const demo = role === 'specialist' ? DEMO_SPECIALIST : role === 'teacher' ? DEMO_TEACHER : DEMO_PARENT;
    setUserState(demo);
    return demo;
  }, []);

  const register = useCallback((name: string, email: string, role: UserRole, isSubscribed = false) => {
    const newUser: User = {
      name,
      email,
      role,
      isSubscribed: role === 'specialist' ? isSubscribed : false,
      avatar: makeAvatar(name),
    };
    setUserState(newUser);
    return newUser;
  }, []);

  const logout = useCallback(() => setUserState(null), []);

  const toggleSubscription = useCallback(() => {
    setUserState(prev => {
      if (!prev || prev.role !== 'specialist') return prev;
      return { ...prev, isSubscribed: !prev.isSubscribed };
    });
  }, []);

  return { user, login, register, logout, toggleSubscription };
}
