'use client';

import { SessionProvider } from 'next-auth/react';
import { useSessionSync } from '@/hooks/use-session-sync';

function SessionSyncWrapper({ children }: { children: React.ReactNode }) {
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
