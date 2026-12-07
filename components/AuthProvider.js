"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

const Ctx = createContext({});
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }) {
  const { data, isPending } = authClient.useSession();
  const user = data?.user || null;
  const [jwtReady, setJwtReady] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  // BetterAuth session -> Express HTTPOnly JWT cookie
  useEffect(() => {
    if (isPending) return;
    if (!user) {
      setJwtReady(false);
      setWishlist([]);
      return;
    }
    let active = true;
    (async () => {
      try {
        const r = await fetch("/api/jwt");
        const { token } = await r.json();
        await fetch("/server/api/auth/jwt", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const saved = await api("/wishlist");
        if (active) setWishlist(saved.map((s) => s._id));
      } catch {}
      if (active) setJwtReady(true);
    })();
    return () => {
      active = false;
    };
  }, [user?.email, isPending]);

  const logout = useCallback(async () => {
    try {
      await fetch("/server/api/auth/logout", { method: "POST", credentials: "include" });
      await authClient.signOut();
      toast.success("You have been logged out");
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  }, []);

  const toggleWish = useCallback(
    async (id) => {
      if (!user) return toast.error("Please log in to save studios");
      try {
        const r = await api(`/wishlist/${id}`, { method: "POST" });
        setWishlist((w) => (r.saved ? [...w, id] : w.filter((x) => x !== id)));
        toast.success(r.saved ? "Saved to your wishlist" : "Removed from wishlist");
      } catch (e) {
        toast.error(e.message);
      }
    },
    [user]
  );

  return (
    <Ctx.Provider value={{ user, loading: isPending, jwtReady, logout, wishlist, setWishlist, toggleWish }}>
      {children}
    </Ctx.Provider>
  );
}
