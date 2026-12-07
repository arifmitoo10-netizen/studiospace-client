"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { RowSkeleton } from "@/components/Loaders";
import { api } from "@/lib/api";

function Listings() {
  const [studios, setStudios] = useState(null);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api("/studios/mine").then(setStudios).catch((e) => { toast.error(e.message); setStudios([]); });
  }, []);

  const remove = async () => {
    setDeleting(true);
    try {
      await api(`/studios/${target._id}`, { method: "DELETE" });
      setStudios((list) => list.filter((s) => s._id !== target._id));
      toast.success("Studio deleted");
      setTarget(null);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="section-wrap">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">My Studio Listings</h1>
          <p className="section-sub">Manage the spaces you host.</p>
        </div>
        <Link href="/add-studio" className="btn-brand">Add New Studio</Link>
      </div>

      {!studios ? (
        <RowSkeleton />
      ) : studios.length === 0 ? (
        <EmptyState title="You haven't listed a studio yet" text="Turn your spare room into income. It takes about two minutes." href="/add-studio" cta="Add Your First Studio" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300">
          <table className="table">
            <thead>
              <tr><th>Studio</th><th>Category</th><th>Rate</th><th>Rating</th><th className="text-right">Actions</th></tr>
            </thead>
            <tbody>
              {studios.map((s) => (
                <tr key={s._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.image} alt={s.title} className="h-14 w-20 rounded-lg object-cover" />
                      <div>
                        <Link href={`/studios/${s._id}`} className="font-bold hover:text-primary">{s.title}</Link>
                        <p className="text-xs opacity-60">{s.location}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-primary badge-outline">{s.category}</span></td>
                  <td>${s.hourlyRate}/hr</td>
                  <td>{s.rating ? s.rating.toFixed(1) : "New"}</td>
                  <td className="space-x-2 text-right">
                    <Link href={`/studios/edit/${s._id}`} className="btn btn-sm btn-outline btn-primary rounded-full">Update</Link>
                    <button onClick={() => setTarget(s)} className="btn btn-sm btn-error btn-outline rounded-full">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        open={!!target}
        title="Delete this studio?"
        message={`"${target?.title}" will be permanently removed from StudioSpace. This cannot be undone.`}
        confirmText="Yes, delete"
        loading={deleting}
        onConfirm={remove}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

export default function MyListingsPage() {
  return (
    <PrivateRoute>
      <Listings />
    </PrivateRoute>
  );
}
