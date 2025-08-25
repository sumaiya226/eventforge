'use client';
import { useEffect } from 'react';
import { useTheme } from '@/lib/theme';

export default function ThemeToggle(){
  const { mode, init, toggle } = useTheme();
  useEffect(()=>{ init(); },[]);
  return <button className="btn-ghost" onClick={toggle}>{mode==='dark'?'🌙 Dark':'☀️ Light'}</button>;
}
