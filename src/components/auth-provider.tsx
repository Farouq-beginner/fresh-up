'use client';

import { useEffect, useLayoutEffect } from 'react';
import { SessionProvider } from 'next-auth/react';
import { useSessionSync } from '@/hooks/use-session-sync';
import { useAppStore } from '@/lib/store';

function SessionSyncWrapper({ children }: { children: React.ReactNode }) {
  const initFromStorage = useAppStore((s) => s.initFromStorage);

  // Initialize auth from localStorage synchronously before browser paint
  // This prevents the loading spinner flash on page load
  useLayoutEffect(() => {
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
