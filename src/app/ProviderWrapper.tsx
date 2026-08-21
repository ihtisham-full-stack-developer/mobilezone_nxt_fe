'use client';
import { Provider } from 'react-redux';
import { store } from '../store';
import AppToaster from '@/components/ui/AppToaster';

export default function ProviderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <AppToaster />
    </Provider>
  );
} 