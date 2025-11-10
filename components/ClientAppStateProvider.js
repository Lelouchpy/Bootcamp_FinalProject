'use client';
import { AppStateProvider } from './context/AppStateContext';

export default function ClientAppStateProvider({ children }) {
  return <AppStateProvider>{children}</AppStateProvider>;
}