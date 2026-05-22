---
Task ID: 1
Agent: Main Agent
Task: Fix auth persistence - after login, user is redirected back to landing page

Work Log:
- Analyzed the complete auth flow across all files (page.tsx, store.ts, auth-provider.tsx, use-session-sync.ts, login-view.tsx, header.tsx)
- Identified root cause: Race condition in useSessionSync hook - after signIn(), the hook has `isAuthenticated` and `view` in its dependency array, causing a re-trigger when setAuth() sets isAuthenticated=true. If NextAuth hasn't caught up yet (reports 'unauthenticated'), the sync hook immediately clears auth and redirects to landing
- Added `authSetAt` timestamp to Zustand store to track when auth was last set
- Implemented 8-second grace period in useSessionSync: if auth was set recently, don't clear it on 'unauthenticated' status from NextAuth - wait for grace period to pass first
- Removed `isAuthenticated` and `view` from useSessionSync dependency array - uses useAppStore.getState() instead to avoid re-trigger loop
- Removed view redirect logic from useSessionSync entirely - all redirects now consolidated in page.tsx
- Changed initFromStorage to set sessionStatus='unauthenticated' immediately when no stored auth (prevents loading spinner flash for non-logged-in users)
- Changed auth-provider to use useLayoutEffect instead of useEffect for initFromStorage (runs before browser paint, eliminates flash)
- Added hasSeenAuthenticated ref to track if NextAuth ever confirmed the session

Stage Summary:
- Fixed the critical auth persistence bug where users were redirected to landing page after login
- The fix uses a grace period approach: auth set within last 8 seconds won't be cleared by NextAuth 'unauthenticated' status
- All view redirects are now handled in one place (page.tsx) instead of scattered across multiple hooks
- Non-logged-in users see landing page immediately without loading spinner flash
