"use client";
import { useEffect, useState } from "react";
import PrivateRoute from "@/components/PrivateRoute";
import StudioCard from "@/components/StudioCard";
import EmptyState from "@/components/EmptyState";
import { CardSkeleton } from "@/components/Loaders";
import { useAuth } from "@/components/AuthProvider";
import { api } from "@/lib/api";

function Saved() {
  const { wishlist } = useAuth();
  const [studios, setStudios] = useState(null);

  useEffect(() => {
    api("/wishlist").then(setStudios).catch(() => setStudios([]));
  }, []);

  // keep list in sync when a heart is toggled off
  const visible = studios?.filter((s) => wishlist.includes(s._id));

  return (
    <div className="section-wrap">
      <h1 className="section-title">Saved Studios</h1>
      <p className="section-sub">Your shortlist of favourite spaces.</p>
      <div className="mt-8">
        {!visible ? (
          <CardSkeleton count={3} />
        ) : visible.length === 0 ? (
          <EmptyState icon="❤️" title="Nothing saved yet" text="Tap the heart on any studio to keep it here for later." href="/studios" cta="Explore Studios" />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((s) => <StudioCard key={s._id} studio={s} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default function WishlistPage() {
  return (
    <PrivateRoute>
      <Saved />
    </PrivateRoute>
  );
}
