"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useAuth } from "./AuthProvider";

const todayStr = () => new Date().toISOString().slice(0, 10);
const toMin = (t) => (t ? Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5)) : NaN);
const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}:00`);

export default function BookingModal({ studio, open, onClose }) {
  const { user, jwtReady } = useAuth();
  const router = useRouter();
  const [date, setDate] = useState(todayStr());
  const [start, setStart] = useState("10:00");
  const [end, setEnd] = useState("12:00");
  const [note, setNote] = useState("");
  const [slots, setSlots] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    api(`/bookings/slots?studioId=${studio._id}&date=${date}`).then(setSlots).catch(() => setSlots([]));
  }, [open, date, studio._id]);

  const duration = useMemo(() => (toMin(end) - toMin(start)) / 60, [start, end]);
  const total = duration > 0 ? duration * studio.hourlyRate : 0;

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!user) {
      toast.error("Please log in to book a studio");
      return router.push(`/login?redirect=/studios/${studio._id}`);
    }
    if (!jwtReady) return toast.error("Still securing your session, try again in a second");
    if (duration <= 0) return setError("End time must be after start time");
    setBusy(true);
    try {
      await api("/bookings", { method: "POST", body: { studioId: studio._id, date, startTime: start, endTime: end, note } });
      toast.success("Booking request sent! The host will confirm shortly.");
      onClose();
      router.push("/my-bookings");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <form onSubmit={submit} className="modal-box max-w-lg space-y-4">
        <h3 className="text-xl font-bold">Book {studio.title}</h3>
        <label className="form-control block">
          <span className="mb-1 block text-sm font-semibold">Date</span>
          <input type="date" min={todayStr()} value={date} onChange={(e) => setDate(e.target.value)} className="input w-full" required />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="mb-1 block text-sm font-semibold">Start time</span>
            <select className="select w-full" value={start} onChange={(e) => setStart(e.target.value)}>
              {hours.map((h) => <option key={h}>{h}</option>)}
            </select>
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold">End time</span>
            <select className="select w-full" value={end} onChange={(e) => setEnd(e.target.value)}>
              {hours.map((h) => <option key={h}>{h}</option>)}
              <option>23:59</option>
            </select>
          </label>
        </div>

        {slots.length > 0 && (
          <div className="rounded-xl bg-warning/15 p-3 text-sm">
            <p className="font-semibold">Already booked on this date:</p>
            <p>{slots.map((s) => `${s.startTime} – ${s.endTime}`).join(", ")}</p>
          </div>
        )}

        <label>
          <span className="mb-1 block text-sm font-semibold">Note for the host (optional)</span>
          <textarea className="textarea w-full" rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What are you shooting or recording?" />
        </label>

        <div className="rounded-xl bg-base-200 p-4 text-sm">
          <div className="flex justify-between"><span>${studio.hourlyRate} × {duration > 0 ? duration.toFixed(1) : 0} hr</span><span className="font-bold">${total.toFixed(2)}</span></div>
          <div className="flex justify-between opacity-70"><span>Refundable security deposit</span><span>${studio.deposit || 0}</span></div>
        </div>

        {error && <p role="alert" className="rounded-lg bg-error/15 p-3 text-sm font-medium text-error">{error}</p>}

        <div className="modal-action">
          <button type="button" className="btn rounded-full" onClick={onClose} disabled={busy}>Cancel</button>
          <button className="btn-brand" disabled={busy}>
            {busy ? <span className="loading loading-spinner loading-sm" /> : "Confirm Booking Request"}
          </button>
        </div>
      </form>
      <div className="modal-backdrop bg-black/50" onClick={onClose} />
    </div>
  );
}
