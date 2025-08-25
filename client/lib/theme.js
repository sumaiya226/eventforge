'use client';
import { create } from 'zustand';

export const useTheme = create(set => ({
  mode: 'light',
  init: () => {
    const m = localStorage.getItem('theme') || 'light';
    set({ mode: m });
    document.documentElement.classList.toggle('dark', m==='dark');
  },
  toggle: () => set(state => {
    const next = state.mode === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next==='dark');
    return { mode: next };
  })
}));
