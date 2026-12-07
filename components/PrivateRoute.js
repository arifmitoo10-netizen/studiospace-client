"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { Spinner } from "./Loaders";

// Waits for the session to resolve first, so reloading never bounces a logged-in user to /login
export default function PrivateRoute({ children }) {
  const { user, loading, jwtReady } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
  }, [loading, user, pathname, router]);

  if (loading || !user || !jwtReady) return <Spinner label="Checking your session..." />;
  return children;
}
