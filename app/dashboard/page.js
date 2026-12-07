"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import EmptyState from "@/components/EmptyState";
import { RowSkeleton } from "@/components/Loaders";
import { useAuth } from "@/components/AuthProvider";
import { api } from "@/lib/api";
import { STATUS_STYLE } from "@/lib/constants";

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState(null);

  const load = () => {
    api("/bookings/stats").then(setStats).catch(() => setStats({}));
    api("/bookings/host").then(setRequests).catch(() => setRequests([]));
  };
  useEffect(load, []);

  const update = async (id, status) => {
    try {
      await api(`/bookings/${id}/status`, { method: "PATCH", body: { status } });
      toast.success(`Booking marked as ${status}`);
      load();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const cards = [
    { label: "My Listings", value: stats?.listings },
    { label: "My Bookings", value: stats?.myBookings },
    { label: "Pending Requests", value: stats?.pendingRequests },
    { label: "Earnings", value: stats ? `$${(stats.earnings || 0).toFixed(2)}` : undefined },
  ];

  return (
    <div className="section-wrap">
      <h1 className="section-title">Welcome back, {user.name?.split(" ")[0]}</h1>
      <p className="section-sub">Here is a quick look at your hosting and booking activity.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl bg-base-200 p-6">
            <p className="text-sm opacity-70">{c.label}</p>
            {c.value === undefined ? <div className="skeleton mt-2 h-9 w-20" /> : <p className="mt-1 text-3xl font-extrabold text-primary">{c.value}</p>}
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold">Booking requests for your studios</h2>
      <div className="mt-5">
        {!requests ? (
          <RowSkeleton rows={3} />
        ) : requests.length === 0 ? (
          <EmptyState title="No booking requests yet" text="When a creator books one of your studios, it will show up here for you to confirm." href="/add-studio" cta="Add a Studio" />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-300">
            <table className="table">
              <thead><tr><th>Studio</th><th>Creator</th><th>When</th><th>Total</th><th>Status</th><th className="text-right">Action</th></tr></thead>
              <tbody>
                {requests.map((b) => (
                  <tr key={b._id}>
                    <td className="font-semibold">{b.studioTitle}</td>
                    <td>{b.userName}<p className="text-xs opacity-60">{b.userEmail}</p></td>
                    <td>{b.date}<p className="text-xs opacity-60">{b.startTime} – {b.endTime}</p></td>
                    <td>${Number(b.total).toFixed(2)}</td>
                    <td><span className={`badge ${STATUS_STYLE[b.status]}`}>{b.status}</span></td>
                    <td className="space-x-2 text-right">
                      {b.status === "Pending" && (
                        <>
                          <button onClick={() => update(b._id, "Confirmed")} className="btn btn-xs btn-success rounded-full">Confirm</button>
                          <button onClick={() => update(b._id, "Cancelled")} className="btn btn-xs btn-error btn-outline rounded-full">Decline</button>
                        </>
                      )}
                      {b.status === "Confirmed" && (
                        <button onClick={() => update(b._id, "Completed")} className="btn btn-xs btn-info rounded-full">Mark Completed</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PrivateRoute>
      <Dashboard />
    </PrivateRoute>
  );
}
