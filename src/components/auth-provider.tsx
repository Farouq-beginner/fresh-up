'use client';

import { useEffect } from 'react';
import { SessionProvider } from 'next-auth/react';
import { useSessionSync } from '@/hooks/use-session-sync';
import { useAppStore } from '@/lib/store';

function SessionSyncWrapper({ children }: { children: React.ReactNode }) {
  const initFromStorage = useAppStore((s) => s.initFromStorage);

  // Initialize auth from localStorage on first mount (instant, no flash)
  useEffect(() => {
    initFromStorage();
  }, [initFromStorage]);

  useSessionSync();
  return <>{children}</>;
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider
      refetchInterval={60}
      refetchOnWindowFocus={true}
    >
      <SessionSyncWrapper>
        {children}
      </SessionSyncWrapper>
    </SessionProvider>
  );
}
