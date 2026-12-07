"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { RowSkeleton } from "@/components/Loaders";
import { api } from "@/lib/api";
import { STATUS_STYLE } from "@/lib/constants";
import { downloadInvoice } from "@/lib/invoice";

function Bookings() {
  const [bookings, setBookings] = useState(null);
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/bookings/mine").then(setBookings).catch((e) => { toast.error(e.message); setBookings([]); });
  }, []);

  const cancel = async () => {
    setBusy(true);
    try {
      await api(`/bookings/${target._id}/cancel`, { method: "PATCH" });
      setBookings((list) => list.map((b) => (b._id === target._id ? { ...b, status: "Cancelled" } : b)));
      toast.success("Booking cancelled");
      setTarget(null);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="section-wrap">
      <h1 className="section-title">My Bookings</h1>
      <p className="section-sub">Track every reservation you have made. Pending slots can be cancelled until the host confirms.</p>

      <div className="mt-8">
        {!bookings ? (
          <RowSkeleton />
        ) : bookings.length === 0 ? (
          <EmptyState title="No bookings yet" text="Find a studio you love and reserve your first session." href="/studios" cta="Explore Studios" />
        ) : (
          <div className="grid gap-4">
            {bookings.map((b) => (
              <div key={b._id} className="flex flex-col gap-4 rounded-2xl bg-base-200 p-4 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.studioImage} alt={b.studioTitle} className="h-28 w-full rounded-xl object-cover sm:w-44" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold">{b.studioTitle}</h3>
                    <span className={`badge ${STATUS_STYLE[b.status]}`}>{b.status}</span>
                  </div>
                  <p className="mt-1 text-sm opacity-75">{b.date} · {b.startTime} – {b.endTime} ({b.hours} hr)</p>
                  <p className="text-sm opacity-75">Host: {b.hostName}</p>
                  <p className="mt-1 font-bold text-primary">Total ${Number(b.total).toFixed(2)}</p>
                </div>
                <div className="flex gap-2 sm:flex-col">
                  {b.status === "Pending" && (
                    <button onClick={() => setTarget(b)} className="btn btn-sm btn-error btn-outline rounded-full">Cancel Booking</button>
                  )}
                  {(b.status === "Confirmed" || b.status === "Completed") && (
                    <button onClick={() => downloadInvoice(b)} className="btn btn-sm btn-primary btn-outline rounded-full">Download Invoice</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={!!target}
        title="Cancel this booking?"
        message={`Your pending request for "${target?.studioTitle}" on ${target?.date} will be cancelled.`}
        confirmText="Yes, cancel it"
        loading={busy}
        onConfirm={cancel}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <PrivateRoute>
      <Bookings />
    </PrivateRoute>
  );
}
