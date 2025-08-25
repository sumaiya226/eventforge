import { create } from 'zustand';
export const useAuth = create(set => ({
  user: null,
  setUser: (u)=> set({ user: u }),
  setToken: (t)=> { if (typeof window !== 'undefined') localStorage.setItem('token', t); },
  logout: ()=> { if (typeof window !== 'undefined') localStorage.removeItem('token'); set({ user: null }); }
}));
