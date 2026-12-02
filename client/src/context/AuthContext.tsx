import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api } from '../lib/api';
import type { User } from '../types';

interface AuthValue { user: User | null; loading: boolean; login: (email: string,password: string) => Promise<void>; register: (name: string,email: string,password: string) => Promise<void>; logout: () => void }
const AuthContext = createContext<AuthValue | undefined>(undefined);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,setUser] = useState<User|null>(null);
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('supportflow_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(({data}) => setUser(data.user)).catch(() => localStorage.removeItem('supportflow_token')).finally(() => setLoading(false));
  },[]);
  const value = useMemo<AuthValue>(() => ({
    user, loading,
    login: async (email,password) => { const {data}=await api.post('/auth/login',{email,password}); localStorage.setItem('supportflow_token',data.token); setUser(data.user); },
    register: async (name,email,password) => { const {data}=await api.post('/auth/register',{name,email,password}); localStorage.setItem('supportflow_token',data.token); setUser(data.user); },
    logout: () => { localStorage.removeItem('supportflow_token'); setUser(null); }
  }),[user,loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value=useContext(AuthContext); if(!value) throw new Error('useAuth must be used inside AuthProvider'); return value; }
